import { money, orders, products, seller, sellerAccount } from "@beauty-bloom/sample-data";
import type { Metadata } from "next";
import { DataTable, PageTitle, Panel, StatusPill, Tile } from "@/components/pieces";
import { ProductCell } from "@/components/product-cell";

export const metadata: Metadata = { title: "Seller portal" };

export default function SellerPage() {
  const account = sellerAccount(seller, orders, products);
  const listings = products.filter((p) => p.brand._id === seller.brandId);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <PageTitle title={seller.storeName}>
        A seller can withdraw only what the store has released to them.
      </PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile label="Sold" value={money(account.gross)} note="Delivered orders" tone="blue" />
        <Tile
          label="Commission"
          value={money(account.commission)}
          note={`${seller.commissionRate}% of each sale`}
          tone="rose"
        />
        <Tile label="Earned" value={money(account.net)} note="After commission" tone="green" />
        <Tile
          label="Ready to withdraw"
          value={money(account.available)}
          note={`${money(account.dispatched)} released so far`}
          tone="cream"
        />
      </div>
      <Panel title="Listings">
        <DataTable
          head={["Product", "Listing", "Stock", "Price"]}
          right={[2, 3]}
          rows={listings.map((product) => ({
            key: product._id,
            cells: [
              <ProductCell key="product" product={product} />,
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
