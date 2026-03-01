// src/lib/converter.js
// The ONLY file that contains conversion logic

const LB_TO_KG = 0.45359237;

export function lbToKg(lb) {
  if (lb === '' || lb == null) return '';
  const num = Number(lb);
  if (Number.isNaN(num)) return '';
  return Number(num * LB_TO_KG).toFixed(4);
}

export function kgToLb(kg) {
  if (kg === '' || kg == null) return '';
  const num = Number(kg);
  if (Number.isNaN(num)) return '';
  return Number(num / LB_TO_KG).toFixed(4);
}