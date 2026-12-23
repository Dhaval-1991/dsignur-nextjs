import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  index?: string;
  label?: string;
  title: string;
  className?: string;
  children?: React.ReactNode;
};

export function SectionHeading({
  index,
  label,
  title,
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-6', className)}>
      {(index || label) && (
        <div className="flex items-center gap-4">
          {index && <span className="label-mono-sm text-muted">{index}</span>}
          {label && (
            <>
              <span className="h-px w-8 bg-muted" />
              <span className="label-mono-sm text-muted">{label}</span>
            </>
          )}
        </div>
      )}
      <h2 className="font-sans text-display-sm font-medium tracking-tight text-balance md:text-display-md title-accent-bg">
        {title}
      </h2>
      {children && <div className="max-w-prose-narrow text-body-lg text-ink/70">{children}</div>}
    </div>
  );
}
