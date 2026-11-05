import { api } from "./apiClient";

export async function getWastageSummary(params = {}) {
  const qs = new URLSearchParams();
  if (params.outletId && params.outletId !== "all") qs.set("outletId", params.outletId);
  const query = qs.toString() ? `?${qs.toString()}` : "";
  return api(`/wastage/summary${query}`);
}

export async function getWastages(params = {}) {
  const qs = new URLSearchParams();
  if (params.outletId && params.outletId !== "all") qs.set("outletId", params.outletId);
  if (params.startDate) qs.set("startDate", params.startDate);
  if (params.endDate) qs.set("endDate", params.endDate);
  const query = qs.toString() ? `?${qs.toString()}` : "";
  return api(`/wastage${query}`);
}

export async function createWastage(payload) {
  return api("/wastage", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export default {
  getWastageSummary,
  getWastages,
  createWastage
};
