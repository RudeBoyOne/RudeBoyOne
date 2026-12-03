type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="flex w-full shrink-0 flex-col items-center md:w-[140px] lg:items-start">
      <span className="text-center font-heading text-[50px] font-semibold leading-[1.2] text-foreground md:text-[60px] lg:text-[70px]">
        {value}
      </span>
      <span className="text-center font-heading text-[14px] font-normal leading-[1.2] text-muted-foreground md:text-[16px] lg:text-left">
        {label}
      </span>
    </div>
  );
}
