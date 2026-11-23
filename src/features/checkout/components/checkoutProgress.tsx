export function CheckoutProgress() {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] leading-[1.5] text-secondary">
        <span className="text-primary">1 &nbsp;Contact ✓</span>
        <span className="text-primary">2 &nbsp;Delivery ✓</span>
        <span className="text-primary">3 &nbsp;Payment</span>
      </div>
      <div className="relative mt-3 h-px w-full bg-border">
        <div className="absolute top-[-0.5px] right-0 h-[2px] w-1/3 bg-primary" />
      </div>
    </div>
  );
}
