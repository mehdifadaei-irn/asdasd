import { EmptyPanelMessage } from "./EmptyPanelMessage";
import type { TradeStat } from "./types";

type TradeStatsSectionProps = {
  stats: TradeStat[];
};

export function TradeStatsSection({ stats }: TradeStatsSectionProps) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:order-1">
      <h3 className="mb-4 text-sm md:text-base font-semibold text-gray-800">
        اطلاعات معاملات
      </h3>
      {stats.length === 0 ? (
        <EmptyPanelMessage />
      ) : (
        <ul className="divide-y divide-gray-200">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center justify-between py-3 text-xs md:text-sm"
            >
              <span className="text-gray-500">{stat.label}</span>
              <span className="font-medium text-gray-800">{stat.value}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
