import Link from 'next/link';

interface CheckoutStepTitleProps {
  stepNumber: string;
  title: string;
  actionLabel?: string;
  actionHref?: string;
}

export function CheckoutStepTitle({
  stepNumber,
  title,
  actionLabel,
  actionHref = '#',
}: CheckoutStepTitleProps) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-serif text-[22px] leading-[1.2] text-primary">
        <span className="mr-3 text-[12px] text-secondary">{stepNumber}</span>
        {title}
      </h2>
      {actionLabel && (
        <Link
          href={actionHref}
          className="text-[12px] leading-[1.5] text-primary underline underline-offset-4"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
