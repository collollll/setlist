export const FILTER_UNKNOWN_VALUE = "";
export const FILTER_UNKNOWN_LABEL = "정보없음";

export function normalizeFilterField(value: string): string {
  return value.trim();
}

export function toFilterDisplayLabel(value: string): string {
  return normalizeFilterField(value) ? value.trim() : FILTER_UNKNOWN_LABEL;
}

export function toFilterTestIdValue(value: string): string {
  return normalizeFilterField(value) ? value.replace(/\s+/g, "-") : "unknown";
}
