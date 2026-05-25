export type ExchangeEntityRef = {
  id: string;
  meta: { type: string };
};

export type ExchangeAssetInfoValue = {
  title?: string;
  english_title?: string;
  short_title?: string;
  english_short_title?: string;
  trade_symbol?: string;
  english_trade_symbol?: string;
};

export type ExchangeAssetRecord = {
  entity: ExchangeEntityRef;
  type: string;
  value: ExchangeAssetInfoValue;
  id: string;
  meta: {
    version?: number;
    state?: string;
    insert_date_time?: string;
    update_date_time?: string;
    type?: string;
  };
};

export type ExchangeTradeValue = {
  start_date_time?: string;
  end_date_time?: string;
  instrument?: ExchangeEntityRef;
  close_price?: number;
  real_close_price?: number;
  close_price_change?: number;
  close_price_change_percent?: number;
  open_price?: number;
  low_price?: number;
  high_price?: number;
  trade_count?: number;
  buyer_count?: number;
  volume?: number;
  value?: number;
};

export type BidAskOrder = {
  order_rank?: number;
  ask_count?: number;
  ask_volume?: number;
  ask_price?: number;
  bid_count?: number;
  bid_volume?: number;
  bid_price?: number;
};

export type ExchangeBidAskValue = {
  start_date_time?: string;
  end_date_time?: string;
  instrument?: ExchangeEntityRef;
  orders?: BidAskOrder[];
};

export type ExchangeBidAskRecord = {
  entity: ExchangeEntityRef;
  type: string;
  value: ExchangeBidAskValue;
  id: string;
  meta: {
    version?: number;
    state?: string;
    insert_date_time?: string;
    update_date_time?: string;
    type?: string;
  };
};

export type BidAsksApiResponse = {
  data: ExchangeBidAskRecord[];
};

export type ExchangeTradeRecord = {
  entity: ExchangeEntityRef;
  type: string;
  value: ExchangeTradeValue;
  id: string;
  meta: {
    version?: number;
    state?: string;
    insert_date_time?: string;
    update_date_time?: string;
    type?: string;
  };
};

export type TradesApiResponse = {
  data: ExchangeTradeRecord[];
};

export type AssetsApiResponse = {
  data: ExchangeAssetRecord[];
};
