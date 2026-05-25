import type { AssetDetailData } from "@/lib/services/fetch-asset-detail";

export type AssetDetailProps = AssetDetailData;

export type AssetDetailViewData = {
  companyName: string;
  headerPrice: number | undefined;
  symbol: string;
};

export type TradeStat = {
  label: string;
  value: string;
};
