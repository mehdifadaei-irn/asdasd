import type {
  AssetsApiResponse,
  BidAskOrder,
  BidAsksApiResponse,
  ExchangeAssetInfoValue,
  ExchangeTradeValue,
  TradesApiResponse,
} from "@/types/exchange";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export type AssetDetailData = {
  assetId: string;
  asset: ExchangeAssetInfoValue | null;
  trade: ExchangeTradeValue | null;
  orders: BidAskOrder[];
};

export async function fetchAssetDetail(
  assetId: string,
): Promise<AssetDetailData> {
  const [assetRes, bidasksRes, tradesRes] = await Promise.all([
    fetch(`${API_BASE}/assets/${assetId}`, { cache: "force-cache" }),
    fetch(`${API_BASE}/bidasks?asset_id=${assetId}`, { cache: "force-cache" }),
    fetch(`${API_BASE}/trades?asset_id=${assetId}`, { cache: "force-cache" }),
  ]);

  if (!assetRes.ok) {
    throw new Error(`Failed to fetch asset: ${assetRes.status}`);
  }

  const { data: assetRecords } = (await assetRes.json()) as AssetsApiResponse;
  const [info] = assetRecords;

  let orders: BidAskOrder[] = [];
  if (!bidasksRes.ok) {
    console.warn(`Failed to fetch bidasks: ${bidasksRes.status}`);
  } else {
    const { data: bidasks } = (await bidasksRes.json()) as BidAsksApiResponse;
    orders = bidasks?.[0]?.value.orders ?? [];
  }

  let trade: ExchangeTradeValue | null = null;
  if (!tradesRes.ok) {
    console.warn(`Failed to fetch trades: ${tradesRes.status}`);
  } else {
    const { data: trades } = (await tradesRes.json()) as TradesApiResponse;
    const [firstTrade] = trades;
    trade = firstTrade?.value ?? null;
  }

  return {
    assetId,
    asset: info?.value ?? null,
    trade,
    orders,
  };
}
