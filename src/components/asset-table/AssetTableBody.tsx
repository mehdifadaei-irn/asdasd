import type { VirtualItem } from "@tanstack/react-virtual";
import { AssetTableEmptyRow } from "./AssetTableEmptyRow";
import { AssetTableRow } from "./AssetTableRow";
import type { AssetsByEntityId, AssetTableTrade } from "./types";

type AssetTableBodyProps = {
  assetsByEntityId: AssetsByEntityId;
  trades: AssetTableTrade[];
  totalSize: number;
  virtualRows: VirtualItem[];
};

export function AssetTableBody({
  assetsByEntityId,
  trades,
  totalSize,
  virtualRows,
}: AssetTableBodyProps) {
  const hasRows = trades.length > 0;

  return (
    <tbody
      className="relative block w-full"
      style={hasRows ? { height: totalSize } : undefined}
    >
      {hasRows ? (
        virtualRows.map((virtualRow) => (
          <AssetTableRow
            key={virtualRow.key}
            assetsByEntityId={assetsByEntityId}
            trade={trades[virtualRow.index]}
            virtualRow={virtualRow}
          />
        ))
      ) : (
        <AssetTableEmptyRow />
      )}
    </tbody>
  );
}
