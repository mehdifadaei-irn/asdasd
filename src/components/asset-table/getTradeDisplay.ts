import { getAssetSymbol, getAssetName } from "@/lib/helpers/assetHelpers";
import type {
  AssetsByEntityId,
  AssetTableRowData,
  AssetTableTrade,
} from "./types";

export function getTradeDisplay(
  item: AssetTableTrade,
  assetsByEntityId: AssetsByEntityId,
): AssetTableRowData {
  const asset = assetsByEntityId[item.entity.id];

  return {
    symbol: getAssetSymbol(asset) || "-",
    companyName: getAssetName(asset) || "—",
    closePrice: item.value.close_price,
    transactionValue: item.value.value,
  };
}
