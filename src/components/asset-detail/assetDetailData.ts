import { getAssetSymbol, getAssetName } from "@/lib/helpers/assetHelpers";
import { formatNumber } from "@/lib/format";
import type { ExchangeTradeValue } from "@/types/exchange";
import type { AssetDetailProps, AssetDetailViewData, TradeStat } from "./types";

export function getAssetDetailViewData({
  assetId,
  asset,
  trade,
  orders,
}: AssetDetailProps): AssetDetailViewData {
  return {
    symbol: getAssetSymbol(asset) || assetId,
    companyName: getAssetName(asset) || "—",
    headerPrice:
      trade?.close_price ?? trade?.real_close_price ?? orders[0]?.bid_price,
  };
}

export function getTradeStats(trade: ExchangeTradeValue | null): TradeStat[] {
  if (!trade) return [];

  return [
    { label: "پایانی", value: formatNumber(trade.close_price) },
    { label: "بیشترین", value: formatNumber(trade.high_price) },
    { label: "کمترین", value: formatNumber(trade.low_price) },
    { label: "اولین", value: formatNumber(trade.open_price) },
    {
      label: "آخرین",
      value: formatNumber(trade.real_close_price ?? trade.close_price),
    },
    { label: "حجم", value: formatNumber(trade.volume) },
    { label: "ارزش", value: formatNumber(trade.value) },
  ];
}
