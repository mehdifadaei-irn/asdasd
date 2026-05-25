import { GRID_COLS, TABLE_COLUMNS } from "./constants";

export function AssetTableHeader() {
  return (
    <thead className="sticky top-0 z-10 block border-b border-gray-200 bg-gray-50 text-gray-500">
      <tr className="grid px-5 py-3" style={{ gridTemplateColumns: GRID_COLS }}>
        {TABLE_COLUMNS.map((column) => (
          <th key={column} scope="col" className="text-start font-medium">
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
}
