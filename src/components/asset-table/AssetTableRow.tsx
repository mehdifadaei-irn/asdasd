import type { VirtualItem } from "@tanstack/react-virtual";
import { memo } from "react";
import Link from "next/link";
import { formatNumber } from "@/lib/format";
import { GRID_COLS } from "./constants";
import { getTradeDisplay } from "./getTradeDisplay";
import type { AssetsByEntityId, AssetTableTrade } from "./types";

type AssetTableRowProps = {
  assetsByEntityId: AssetsByEntityId;
  trade: AssetTableTrade;
  virtualRow: VirtualItem;
};

function AssetTableRowComponent({
  assetsByEntityId,
  trade,
  virtualRow,
}: AssetTableRowProps) {
  const { symbol, companyName, closePrice, transactionValue } = getTradeDisplay(
    trade,
    assetsByEntityId,
  );

  return (
    <tr
      data-index={virtualRow.index}
      className="absolute top-0 left-0 grid w-full items-center border-b border-gray-200 px-5"
      style={{
        height: virtualRow.size,
        transform: `translateY(${virtualRow.start}px)`,
        gridTemplateColumns: GRID_COLS,
      }}
    >
      <td>
        <Link
          href={`/assets/${trade.entity.id}`}
          className="cursor-pointer font-medium text-blue-600 hover:underline"
        >
          {symbol}
        </Link>
      </td>
      <td className="truncate text-gray-800">{companyName}</td>
      <td className="text-gray-800">{formatNumber(closePrice)}</td>
      <td className="text-gray-800">{formatNumber(transactionValue)}</td>
    </tr>
  );
}

export const AssetTableRow = memo(AssetTableRowComponent);
