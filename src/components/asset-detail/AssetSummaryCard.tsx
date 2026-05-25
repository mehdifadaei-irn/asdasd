import { formatNumber } from "@/lib/format";

type AssetSummaryCardProps = {
  companyName: string;
  headerPrice: number | undefined;
  symbol: string;
};

export function AssetSummaryCard({
  companyName,
  headerPrice,
  symbol,
}: AssetSummaryCardProps) {
  return (
    <section className="mb-6 rounded-lg border border-gray-200 bg-white px-6 py-5 shadow-sm">
      <div className="flex flex-wrap items-baseline gap-3">
        <h2 className="text-lg md:text-2xl font-semibold text-blue-600">
          {symbol}
        </h2>
        <span className="text-lg md:text-2xl font-semibold text-gray-800">
          {formatNumber(headerPrice)}
        </span>
      </div>
      <p className="mt-1 text-xs md:text-sm text-gray-500">{companyName}</p>
    </section>
  );
}
