type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="flex flex-1 md:flex-none md:w-[172px] h-[174px] flex-col justify-center md:justify-start items-center md:items-start">
      <div className="flex flex-col items-center md:items-start justify-center md:justify-start">
        <span className="font-body text-stat-number md:text-stat-number-lg text-foreground text-center">
          {value}
        </span>
        <span className="font-body text-stat-label md:text-stat-label-lg text-muted text-center md:text-left">
          {label}
        </span>
      </div>
    </div>
  );
}