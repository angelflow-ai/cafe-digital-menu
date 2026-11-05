import express from "express";
import mongoose from "mongoose";
import { Wastage } from "../models/Wastage.js";
import { RawMaterial, store, usingMongo } from "../db.js";

const router = express.Router();

// In-memory fallback cache in case MongoDB is running in offline/memory mode
const memoryWastages = [];

function escapeRegex(text) {
  return String(text || "").replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function convertToTargetUnit(amount, fromUnit, targetUnit) {
  const value = Number(amount) || 0;
  const from = String(fromUnit || "").trim().toLowerCase();
  const to = String(targetUnit || "").trim().toLowerCase();

  if (!from || !to || from === to) return value;

  // Mass (kg <-> g)
  if (["kg", "kilogram", "kilograms"].includes(from) && ["g", "gram", "grams"].includes(to)) {
    return value * 1000;
  }
  if (["g", "gram", "grams"].includes(from) && ["kg", "kilogram", "kilograms"].includes(to)) {
    return value / 1000;
  }

  // Volume (L <-> ml)
  if (["l", "liter", "litre", "liters", "litres"].includes(from) && ["ml", "milliliter", "millilitre", "milliliters", "millilitres"].includes(to)) {
    return value * 1000;
  }
  if (["ml", "milliliter", "millilitre", "milliliters", "millilitres"].includes(from) && ["l", "liter", "litre", "liters", "litres"].includes(to)) {
    return value / 1000;
  }

  return value;
}

// GET /api/wastage/summary: Return total loss amount sum for today and this month
router.get("/summary", async (req, res, next) => {
  try {
    const outletId = req.query.outletId && req.query.outletId !== "all" ? String(req.query.outletId).trim() : null;

    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    let logs = [];
    if (usingMongo()) {
      const filter = {};
      if (outletId) {
        filter.outletId = outletId;
      }
      logs = await Wastage.find(filter).lean();
    } else {
      logs = memoryWastages.filter((w) => (!outletId ? true : String(w.outletId || "") === outletId));
    }

    let todayLoss = 0;
    let monthLoss = 0;
    let totalLoss = 0;

    for (const log of logs) {
      const loss = Number(log.totalCostLoss || 0);
      totalLoss += loss;

      const logDate = new Date(log.date || log.createdAt || now);
      if (logDate >= startOfToday && logDate <= endOfToday) {
        todayLoss += loss;
      }
      if (logDate >= startOfMonth && logDate <= endOfMonth) {
        monthLoss += loss;
      }
    }

    return res.json({
      todayLoss: Math.round(todayLoss * 100) / 100,
      monthLoss: Math.round(monthLoss * 100) / 100,
      totalLoss: Math.round(totalLoss * 100) / 100,
      totalRecords: logs.length
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/wastage: Return wastage logs sorted by date descending
router.get("/", async (req, res, next) => {
  try {
    const outletId = req.query.outletId && req.query.outletId !== "all" ? String(req.query.outletId).trim() : null;
    const startDate = req.query.startDate || req.query.from ? new Date(req.query.startDate || req.query.from) : null;
    const endDate = req.query.endDate || req.query.to ? new Date(req.query.endDate || req.query.to) : null;
    if (endDate) {
      endDate.setHours(23, 59, 59, 999);
    }

    if (usingMongo()) {
      const filter = {};
      if (outletId) {
        filter.outletId = outletId;
      }
      if (startDate || endDate) {
        filter.date = {};
        if (startDate) filter.date.$gte = startDate;
        if (endDate) filter.date.$lte = endDate;
      }

      const logs = await Wastage.find(filter).sort({ date: -1, createdAt: -1 }).lean();
      return res.json(logs);
    }

    // Fallback in-memory mode
    const logs = [...memoryWastages]
      .filter((w) => {
        if (outletId && String(w.outletId || "") !== outletId) return false;
        const wDate = new Date(w.date || w.createdAt);
        if (startDate && wDate < startDate) return false;
        if (endDate && wDate > endDate) return false;
        return true;
      })
      .sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt));

    return res.json(logs);
  } catch (error) {
    next(error);
  }
});

// POST /api/wastage: Save log, decrement stock from Inventory collection if matched
router.post("/", async (req, res, next) => {
  try {
    const {
      outletId = "",
      itemType = "inventory",
      itemId = "",
      itemName,
      quantity,
      unit,
      costPerUnit,
      reason = "",
      date,
      loggedBy = "Owner"
    } = req.body;

    const trimmedName = String(itemName || "").trim();
    if (!trimmedName) {
      return res.status(400).json({ message: "Item name is required." });
    }

    const qty = Number(quantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      return res.status(400).json({ message: "Quantity must be a positive number." });
    }

    const effectiveItemType = itemType === "menu_item" ? "menu_item" : "inventory";
    let effectiveCostPerUnit = costPerUnit != null && Number.isFinite(Number(costPerUnit)) ? Number(costPerUnit) : 0;
    let matchedMaterial = null;

    // If itemType is inventory, try to match against Inventory (RawMaterial) collection
    if (effectiveItemType === "inventory") {
      const targetOutletId = outletId && outletId !== "all" ? String(outletId).trim() : null;

      if (usingMongo()) {
        const lookupConditions = [
          { name: new RegExp(`^${escapeRegex(trimmedName)}$`, "i") },
          { id: slugify(trimmedName) }
        ];

        if (itemId) {
          lookupConditions.unshift({ id: String(itemId).trim() });
          if (mongoose.isValidObjectId(itemId)) {
            lookupConditions.unshift({ _id: itemId });
          }
        }

        const mongoFilter = { $or: lookupConditions };
        if (targetOutletId) {
          mongoFilter.$and = [
            {
              $or: [
                { outletId: targetOutletId },
                ...(mongoose.isValidObjectId(targetOutletId) ? [{ outletId: new mongoose.Types.ObjectId(targetOutletId) }] : [])
              ]
            }
          ];
        }

        matchedMaterial = await RawMaterial.findOne(mongoFilter);
      } else {
        const rawMaterials = await store.rawMaterials({ outletId: targetOutletId });
        matchedMaterial = (rawMaterials || []).find((m) => {
          if (itemId && (m.id === itemId || String(m._id || "") === itemId)) return true;
          if (m.name && m.name.toLowerCase() === trimmedName.toLowerCase()) return true;
          if (m.id && m.id.toLowerCase() === slugify(trimmedName)) return true;
          return false;
        });
      }

      // If matched in Inventory collection, resolve cost and decrement stock
      if (matchedMaterial) {
        if (!effectiveCostPerUnit) {
          effectiveCostPerUnit = Number(matchedMaterial.costPerUnit ?? matchedMaterial.purchasePrice ?? 0);
        }

        const materialUnit = matchedMaterial.unit || "pcs";
        const inputUnit = unit || materialUnit;
        const deductionQty = convertToTargetUnit(qty, inputUnit, materialUnit);

        try {
          await store.adjustRawMaterialStock(
            matchedMaterial.id,
            -deductionQty,
            `Wastage: ${reason || "General wastage"}`,
            `wastage-${Date.now()}`,
            matchedMaterial.outletId || targetOutletId
          );
        } catch (adjustError) {
          console.warn("Stock adjustment notice via store.adjustRawMaterialStock:", adjustError.message);
          if (usingMongo()) {
            await RawMaterial.updateOne(
              { _id: matchedMaterial._id },
              { $inc: { stock: -deductionQty } }
            );
          }
        }
      }
    }

    const calculatedTotalLoss = req.body.totalCostLoss != null && Number.isFinite(Number(req.body.totalCostLoss))
      ? Number(req.body.totalCostLoss)
      : Math.round(qty * effectiveCostPerUnit * 100) / 100;

    const wastageData = {
      outletId: String(outletId || (matchedMaterial?.outletId ? String(matchedMaterial.outletId) : "")),
      itemType: effectiveItemType,
      itemName: matchedMaterial?.name || trimmedName,
      quantity: qty,
      unit: String(unit || matchedMaterial?.unit || "pcs").trim(),
      costPerUnit: effectiveCostPerUnit,
      totalCostLoss: calculatedTotalLoss,
      reason: String(reason || "").trim(),
      date: date ? new Date(date) : new Date(),
      loggedBy: String(loggedBy || "Owner").trim()
    };

    if (usingMongo()) {
      const createdRecord = new Wastage(wastageData);
      await createdRecord.save();
      return res.status(201).json(createdRecord);
    }

    const fallbackRecord = {
      ...wastageData,
      _id: `mem-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    memoryWastages.push(fallbackRecord);
    return res.status(201).json(fallbackRecord);
  } catch (error) {
    next(error);
  }
});

export default router;
