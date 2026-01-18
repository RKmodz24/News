import { cn } from '@/lib/utils';

interface AdPlaceholderProps {
  width?: string;
  height?: string;
  className?: string;
}

export default function AdPlaceholder({
  width = '100%',
  height = '90px',
  className,
}: AdPlaceholderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-center bg-muted/50 border-2 border-dashed border-muted-foreground/30 rounded-lg text-muted-foreground text-sm',
        className
      )}
      style={{ width, height }}
    >
      Ad Placeholder
    </div>
  );
}
