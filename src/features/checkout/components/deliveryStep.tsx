import { CheckoutStepTitle } from './checkoutStepTitle';

export function DeliveryStep() {
  return (
    <div className="mt-6">
      <CheckoutStepTitle stepNumber="02" title="Delivery" actionLabel="Edit" />
      <p className="mt-3 text-[13px] leading-[1.6] text-primary">
        Maya Bennett
        <br />
        120 Spring Street, Apt 4B
        <br />
        New York, NY 10012
      </p>

      <div className="mt-5 flex items-center justify-between border border-primary p-4">
        <div>
          <p className="text-[13px] leading-[1.5] text-primary">
            ● &nbsp;Standard delivery
          </p>
          <p className="mt-1 pl-[18px] text-[11px] leading-[1.5] text-secondary">
            Arrives November 10–12
          </p>
        </div>
        <p className="text-[11px] tracking-[0.06em] text-primary">FREE</p>
      </div>
      <div className="mt-6 h-px w-full bg-border" />
    </div>
  );
}
