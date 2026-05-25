import type {
  ExchangeAssetInfoValue,
  ExchangeTradeRecord,
} from "@/types/exchange";

export type AssetsByEntityId = Record<string, ExchangeAssetInfoValue>;

export type AssetTableTrade = ExchangeTradeRecord;

export type AssetTableRowData = {
  symbol: string;
  companyName: string;
  closePrice: number | undefined;
  transactionValue: number | undefined;
};
