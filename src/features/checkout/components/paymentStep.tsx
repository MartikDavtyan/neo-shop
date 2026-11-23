import { CheckoutStepTitle } from './checkoutStepTitle';
import { CheckoutField } from './checkoutField';

export function PaymentStep({ totalAmount }: { totalAmount: string }) {
  return (
    <div className="mt-6">
      <CheckoutStepTitle stepNumber="03" title="Payment" />
      <p className="mt-3 text-[11px] leading-[1.5] text-secondary">
        Your payment details are encrypted and secure.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        <button
          type="button"
          className="h-[50px] border border-border text-[12px] text-primary transition-colors hover:border-primary"
        >
          Apple Pay
        </button>
        <button
          type="button"
          className="h-[50px] border border-border text-[12px] text-primary transition-colors hover:border-primary"
        >
          Klarna
        </button>
      </div>

      <p className="my-5 text-center text-[11px] leading-[1.5] text-secondary">
        or pay with card
      </p>

      <div className="border border-primary p-4">
        <p className="text-[12px] leading-[1.5] text-primary">
          ● &nbsp;Credit or debit card
        </p>
        <p className="mt-2 text-[10px] tracking-[0.1em] text-secondary">
          VISA &nbsp;&nbsp;&nbsp; Mastercard &nbsp;&nbsp;&nbsp; AMEX
        </p>

        <div className="mt-5 space-y-4">
          <CheckoutField label="Card number" value="4242  4242  4242  4242" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <CheckoutField label="Expiry date" value="MM / YY" />
            <CheckoutField label="Security code" value="CVC" />
          </div>
          <CheckoutField label="Name on card" value="Maya Bennett" />
        </div>
      </div>

      <p className="mt-5 text-[12px] leading-[1.5] text-primary">
        ☑ &nbsp;Billing address is the same as delivery
      </p>

      <button
        type="button"
        className="mt-6 h-[50px] w-full bg-primary text-[12px] font-medium text-inverse transition-opacity hover:opacity-85"
      >
        Pay {totalAmount} &nbsp;→
      </button>
      <p className="mt-4 text-[10px] leading-[1.5] text-secondary">
        By placing your order, you agree to our Terms &amp; Privacy Policy.
      </p>
    </div>
  );
}
