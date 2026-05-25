import type { ExchangeAssetInfoValue } from "@/types/exchange";

export function getAssetSymbol(
  asset: ExchangeAssetInfoValue | null | undefined,
): string {
  if (!asset) return "نامعلوم";
  return asset.trade_symbol || asset.english_trade_symbol || "نامعلوم";
}

export function getAssetName(
  asset: ExchangeAssetInfoValue | null | undefined,
): string {
  if (!asset) return "";
  return asset.short_title || asset.title || "";
}
