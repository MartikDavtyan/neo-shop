import { CheckoutStepTitle } from './checkoutStepTitle';

export function ContactStep({ email }: { email: string }) {
  return (
    <div className="mt-[30px]">
      <CheckoutStepTitle stepNumber="01" title="Contact" actionLabel="Edit" />
      <p className="mt-3 text-[13px] leading-[1.5] text-primary">{email}</p>
      <div className="mt-6 h-px w-full bg-border" />
    </div>
  );
}
