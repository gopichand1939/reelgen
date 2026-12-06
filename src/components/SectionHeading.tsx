interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-2xl flex-col ${alignment}`}>
      <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6D28D9]">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#181520] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#4B4658] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
