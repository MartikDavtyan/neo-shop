import Link from 'next/link';

const CART_ITEMS = [
  {
    name: 'The double-face coat',
    meta: 'Oatmeal / M · Qty 1',
    price: '$380.00',
  },
  {
    name: 'Essential cashmere knit',
    meta: 'Ivory / M · Qty 1',
    price: '$160.00',
  },
];

export function OrderSummary() {
  return (
    <aside className="w-full min-[1440px]:w-[492px]">
      <div className="border border-border bg-surface p-7">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-[26px] leading-[1.2] text-primary">
            Your bag ({CART_ITEMS.length})
          </h2>
          <Link
            href="#"
            className="text-[11px] text-primary underline underline-offset-4"
          >
            Edit bag
          </Link>
        </div>

        {CART_ITEMS.map((item) => (
          <div key={item.name} className="mt-6 flex gap-[19px]">
            <div
              className="h-24 w-[75px] shrink-0 bg-[#dcd7cd]"
              role="img"
              aria-label={item.name}
            />
            <div className="flex flex-1 flex-col justify-center">
              <p className="text-[12px] font-medium leading-[1.5] text-primary">
                {item.name}
              </p>
              <p className="text-[11px] leading-[1.5] text-secondary">
                {item.meta}
              </p>
              <p className="mt-2 text-[12px] leading-[1.5] text-primary">
                {item.price}
              </p>
            </div>
          </div>
        ))}

        <div className="mt-6 h-px w-full bg-border" />

        <div className="mt-6 flex h-12 items-center justify-between border border-border px-3 text-[12px] text-secondary">
          <span>Gift card or promo code</span>
          <button type="button" className="text-primary">
            Apply
          </button>
        </div>

        <dl className="mt-6 space-y-[18px] text-[12px] leading-[1.5]">
          <div className="flex justify-between">
            <dt className="text-secondary">Subtotal</dt>
            <dd className="text-primary">$540.00</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-secondary">Shipping</dt>
            <dd className="text-primary">Complimentary</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-secondary">Estimated tax</dt>
            <dd className="text-primary">$43.20</dd>
          </div>
        </dl>

        <div className="mt-6 h-px w-full bg-border" />

        <div className="mt-6 flex items-baseline justify-between">
          <p className="font-serif text-[24px] text-primary">Total</p>
          <p className="text-[13px] text-primary">USD &nbsp;$583.20</p>
        </div>
      </div>

      <div className="mt-8">
        <p className="font-serif text-[24px] leading-[1.2] text-primary">
          Need a hand?
        </p>
        <p className="mt-3 text-[12px] leading-[1.5] text-secondary">
          Our client care team is here to help.
        </p>
        <Link
          href="#"
          className="mt-2 inline-block text-[12px] text-primary underline underline-offset-4"
        >
          Contact us
        </Link>
      </div>
    </aside>
  );
}
