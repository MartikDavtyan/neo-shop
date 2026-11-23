import { CheckoutProgress } from '@/features/checkout/components/checkoutProgress';
import { ContactStep } from '@/features/checkout/components/contactStep';
import { DeliveryStep } from '@/features/checkout/components/deliveryStep';
import { PaymentStep } from '@/features/checkout/components/paymentStep';
import { OrderSummary } from '@/features/checkout/components/orderSummary';

export default function CheckoutPage() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <section className="px-5 pt-[29px] pb-[60px] md:px-8 min-[1440px]:px-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[10px] leading-[1.5] tracking-[0.06em] text-secondary">
            BAG / CHECKOUT
          </p>
          <h1 className="mt-4 font-serif text-[44px] leading-[1.08] text-primary md:text-[52px] min-[1440px]:text-[66px]">
            Almost yours.
          </h1>
          <p className="mt-3 text-[13px] leading-[1.5] text-secondary">
            Thoughtful pieces. A seamless finish.
          </p>
          <div className="mt-[46px] flex flex-col gap-12 min-[1440px]:grid min-[1440px]:grid-cols-[672px_492px] min-[1440px]:justify-between min-[1440px]:gap-16">
            <div className="min-w-0">
              <CheckoutProgress />
              <ContactStep email="maya.bennett@email.com" />
              <DeliveryStep />
              <PaymentStep totalAmount="$583.20" />
            </div>
            <OrderSummary />
          </div>
        </div>
      </section>
    </main>
  );
}
