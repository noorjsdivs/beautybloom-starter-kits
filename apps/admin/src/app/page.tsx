import { money, orderReference, orders, products, round2 } from "@beauty-bloom/sample-data";
import { DataTable, PageTitle, Panel, StatusPill, Tile } from "@/components/pieces";
import { ProductCell } from "@/components/product-cell";

export default function OverviewPage() {
  const recognised = orders.filter((o) => o.status === "delivered" || o.status === "completed");
  const sales = round2(recognised.reduce((sum, order) => sum + order.total, 0));
  const waiting = products.filter((p) => p.approvalStatus === "pending").length;
  const units = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <PageTitle title="Sales overview">
        Every figure is worked out from the sample records.
      </PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile label="Sales" value={money(sales)} note="Delivered orders" tone="green" />
        <Tile label="Orders" value={orders.length} note="In every status" tone="blue" />
        <Tile label="Stock" value={units} note="Units on the shelf" tone="cream" />
        <Tile label="To approve" value={waiting} note="Seller listings" tone="rose" />
      </div>
      <Panel title="Orders">
        <DataTable
          head={["Order", "Customer", "Items", "Payment", "Status", "Total"]}
          right={[2, 5]}
          rows={orders.map((order) => ({
            key: order._id,
            cells: [
              <span key="ref" className="font-semibold">
                {orderReference(order)}
              </span>,
              order.customer,
              order.items.reduce((sum, item) => sum + item.quantity, 0),
              <StatusPill key="payment" status={order.paymentStatus} />,
              <StatusPill key="status" status={order.status} />,
              money(order.total),
            ],
          }))}
        />
      </Panel>
      <Panel title="Products">
        <DataTable
          head={["Product", "Category", "Listing", "Stock", "Price"]}
          right={[3, 4]}
          rows={products.map((product) => ({
            key: product._id,
            cells: [
              <ProductCell key="product" product={product} />,
              product.category.name,
              <StatusPill key="listing" status={product.approvalStatus} />,
              product.stock,
              money(product.price),
            ],
          }))}
        />
      </Panel>
    </div>
  );
}
