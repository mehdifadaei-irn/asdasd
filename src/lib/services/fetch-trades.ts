import type {
  AssetsApiResponse,
  ExchangeAssetInfoValue,
  ExchangeTradeRecord,
  TradesApiResponse,
} from "@/types/exchange";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export type TradesPageData = {
  trades: ExchangeTradeRecord[];
  assetsByEntityId: Record<string, ExchangeAssetInfoValue>;
};

export async function fetchTradesPageData(): Promise<TradesPageData> {
  const [tradesRes, assetsRes] = await Promise.all([
    fetch(`${API_BASE}/trades`, { cache: "force-cache" }),
    fetch(`${API_BASE}/assets`, { cache: "force-cache" }),
  ]);

  if (!tradesRes.ok) {
    throw new Error(`Failed to fetch trades: ${tradesRes.status}`);
  }
  
  const { data: trades } = (await tradesRes.json()) as TradesApiResponse;

  const assetsByEntityId: Record<string, ExchangeAssetInfoValue> = {};

  if (assetsRes.ok) {
    const { data: assets } = (await assetsRes.json()) as AssetsApiResponse;
    for (const asset of assets) {
      assetsByEntityId[asset.entity.id] = asset.value;
    }
  }

  return { trades, assetsByEntityId };
}
