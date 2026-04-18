import { format, parse } from 'date-fns';
import { Calendar as CalendarIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface DatepickerWithResetProps {
  value?: string;
  onChange?: (date: string | undefined) => void;
}

export function DatepickerWithReset({
  value,
  onChange,
}: DatepickerWithResetProps) {
  const date = value ? parse(value, 'yyyy-MM-dd', new Date()) : undefined;

  const handleDateChange = (newDate: Date | undefined) => {
    if (newDate) {
      onChange?.(format(newDate, 'yyyy-MM-dd'));
    } else {
      onChange?.(undefined);
    }
  };

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange?.(undefined);
  };

  return (
    <div className="flex flex-col gap-4">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              'w-60 justify-between text-left font-normal pr-2',
              !date && 'text-muted-foreground',
            )}
          >
            <span className="flex items-center">
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, 'PPP') : 'Pick a date'}
            </span>
            {date && (
              <button
                onClick={handleReset}
                className="ml-auto inline-flex items-center justify-center rounded hover:bg-accent p-1"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Clear date</span>
              </button>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleDateChange}
            disabled={(date) =>
              date > new Date() || date < new Date('1900-01-01')
            }
            autoFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
