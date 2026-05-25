import type { BidAskOrder } from "@/types/exchange";
import { EmptyPanelMessage } from "./EmptyPanelMessage";
import { OrdersTable } from "./OrdersTable";

type OrdersSectionProps = {
  orders: BidAskOrder[];
};

export function OrdersSection({ orders }: OrdersSectionProps) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm lg:order-2">
      <h3 className="mb-4 text-sm md:text-base font-semibold text-gray-800">
        عرضه و تقاضا
      </h3>
      {orders.length === 0 ? (
        <EmptyPanelMessage />
      ) : (
        <OrdersTable orders={orders} />
      )}
    </section>
  );
}
