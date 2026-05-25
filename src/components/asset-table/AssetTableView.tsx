import type { VirtualItem } from "@tanstack/react-virtual";
import type { RefObject } from "react";
import { AssetTableBody } from "./AssetTableBody";
import { AssetTableHeader } from "./AssetTableHeader";
import type { AssetsByEntityId, AssetTableTrade } from "./types";

type AssetTableViewProps = {
  assetsByEntityId: AssetsByEntityId;
  scrollRef: RefObject<HTMLDivElement | null>;
  totalSize: number;
  trades: AssetTableTrade[];
  virtualRows: VirtualItem[];
};

export function AssetTableView({
  assetsByEntityId,
  scrollRef,
  totalSize,
  trades,
  virtualRows,
}: AssetTableViewProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white text-xs md:text-sm shadow-sm">
      <div ref={scrollRef} className="max-h-[calc(100vh-11rem)] overflow-auto">
        <table className="grid w-full border-collapse text-xs md:text-sm">
          <AssetTableHeader />
          <AssetTableBody
            assetsByEntityId={assetsByEntityId}
            trades={trades}
            totalSize={totalSize}
            virtualRows={virtualRows}
          />
        </table>
      </div>
    </div>
  );
}
