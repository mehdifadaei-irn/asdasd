import { formatNumber } from "@/lib/format";
import type { BidAskOrder } from "@/types/exchange";

type OrdersTableProps = {
  orders: BidAskOrder[];
};

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <div>
      <table className="w-full min-w-lg border-collapse text-xs md:text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-gray-500">
            <th scope="col" className="px-2 py-2 font-medium">
              دستور
            </th>
            <th scope="col" className="px-2 py-2 font-medium">
              تعداد
            </th>
            <th scope="col" className="px-2 py-2 font-medium">
              خرید
            </th>
            <th scope="col" className="px-2 py-2 font-medium">
              فروش
            </th>
            <th scope="col" className="px-2 py-2 font-medium">
              تعداد
            </th>
            <th scope="col" className="px-2 py-2 font-medium">
              دستور
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr
              key={order.order_rank ?? index}
              className="border-b border-gray-200 last:border-b-0"
            >
              <td className="px-2 py-2.5 text-center text-gray-800">
                {formatNumber(order.bid_count)}
              </td>
              <td className="px-2 py-2.5 text-center text-gray-800">
                {formatNumber(order.bid_volume)}
              </td>
              <td className="px-2 py-2.5 text-center font-medium text-teal-600">
                {formatNumber(order.bid_price)}
              </td>
              <td className="px-2 py-2.5 text-center font-medium text-rose-600">
                {formatNumber(order.ask_price)}
              </td>
              <td className="px-2 py-2.5 text-center text-rose-600">
                {formatNumber(order.ask_volume)}
              </td>
              <td className="px-2 py-2.5 text-center text-rose-600">
                {formatNumber(order.ask_count)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
