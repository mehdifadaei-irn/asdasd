"use client";

import { useVirtualizer } from "@tanstack/react-virtual";
import { useMemo, useRef, useState } from "react";
import { getAssetSymbol, getAssetName } from "@/lib/helpers/assetHelpers";
import { AssetSearch } from "./asset-table/AssetSearch";
import { AssetTableView } from "./asset-table/AssetTableView";
import { ROW_HEIGHT, SEARCH_DEBOUNCE_MS } from "./asset-table/constants";
import type { AssetsByEntityId, AssetTableTrade } from "./asset-table/types";
import { useDebouncedValue } from "./asset-table/useDebouncedValue";

type AssetTableProps = {
  trades: AssetTableTrade[];
  assetsByEntityId: AssetsByEntityId;
};

export function AssetTable({ trades, assetsByEntityId }: AssetTableProps) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, SEARCH_DEBOUNCE_MS);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim();
    if (!q) return trades;

    return trades.filter((item) => {
      const asset = assetsByEntityId[item.entity.id];
      const symbol = getAssetSymbol(asset);
      const name = getAssetName(asset);

      return symbol.includes(q) || name.includes(q);
    });
  }, [trades, assetsByEntityId, debouncedQuery]);

  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 15,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-slate-700 px-6 py-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-base md:text-xl font-semibold tracking-tight">
            لیست دارایی‌ها
          </h1>

          <AssetSearch query={query} onQueryChange={setQuery} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <AssetTableView
          assetsByEntityId={assetsByEntityId}
          scrollRef={scrollRef}
          totalSize={rowVirtualizer.getTotalSize()}
          trades={filtered}
          virtualRows={virtualRows}
        />
      </main>
    </div>
  );
}
