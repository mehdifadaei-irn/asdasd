import { AssetBreadcrumb } from "./asset-detail/AssetBreadcrumb";
import {
  getAssetDetailViewData,
  getTradeStats,
} from "./asset-detail/assetDetailData";
import { AssetPageHeader } from "./asset-detail/AssetPageHeader";
import { AssetSummaryCard } from "./asset-detail/AssetSummaryCard";
import { OrdersSection } from "./asset-detail/OrdersSection";
import { TradeStatsSection } from "./asset-detail/TradeStatsSection";
import type { AssetDetailProps } from "./asset-detail/types";

export function AssetDetail({
  assetId,
  asset,
  trade,
  orders,
}: AssetDetailProps) {
  const { companyName, headerPrice, symbol } = getAssetDetailViewData({
    assetId,
    asset,
    trade,
    orders,
  });
  const tradeStats = getTradeStats(trade);

  return (
    <div className="min-h-screen bg-gray-100">
      <AssetPageHeader />

      <main className="mx-auto max-w-6xl px-4 py-6">
        <AssetBreadcrumb symbol={symbol} />
        <AssetSummaryCard
          companyName={companyName}
          headerPrice={headerPrice}
          symbol={symbol}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <OrdersSection orders={orders} />
          <TradeStatsSection stats={tradeStats} />
        </div>
      </main>
    </div>
  );
}
