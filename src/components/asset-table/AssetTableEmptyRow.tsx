import { memo } from "react";

function AssetTableEmptyRowComponent() {
  return (
    <tr>
      <td colSpan={4} className="block px-5 py-10 text-center text-gray-400">
        موردی یافت نشد
      </td>
    </tr>
  );
}

export const AssetTableEmptyRow = memo(AssetTableEmptyRowComponent);
