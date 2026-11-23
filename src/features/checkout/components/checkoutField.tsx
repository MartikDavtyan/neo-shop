interface CheckoutFieldProps {
  label: string;
  value?: string;
  className?: string;
}

export function CheckoutField({
  label,
  value,
  className = '',
}: CheckoutFieldProps) {
  return (
    <div className={className}>
      <p className="text-[11px] leading-[1.5] text-secondary">{label}</p>
      <div className="mt-2 flex h-[50px] items-center border border-border px-3.5 text-[12px] text-primary">
        {value ?? ''}
      </div>
    </div>
  );
}
