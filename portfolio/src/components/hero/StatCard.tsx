import { Card, CardContent } from '@/components/ui/card';

type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <Card className="flex flex-1 md:flex-none md:w-[172px] h-[174px] flex-col justify-center md:justify-start items-center md:items-start gap-0 bg-transparent rounded-none ring-0 p-0 border-0 overflow-hidden">
      <CardContent className="flex flex-col items-center md:items-start justify-center md:justify-start gap-0 p-0">
        <span className="font-body font-bold text-[67px] md:text-[110px] leading-none text-foreground text-center">
          {value}
        </span>
        <span className="font-body font-normal text-[14px] md:text-[24px] leading-none text-muted text-center md:text-left">
          {label}
        </span>
      </CardContent>
    </Card>
  );
}