import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MonthRange {
  start: { month: number; year: number } | null;
  end: { month: number; year: number } | null;
}

interface MonthRangePickerProps {
  value?: MonthRange;
  onChange?: (range: MonthRange) => void;
  placeholder?: string;
  disabled?: boolean;
  yearRange?: { start: number; end: number };
}

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function MonthRangePicker({
  value,
  onChange,
  placeholder = 'Select month range',
  disabled = false,
  yearRange = { start: 2025, end: 2040 },
}: MonthRangePickerProps) {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();

  const [range, setRange] = useState<MonthRange>(
    value || { start: null, end: null },
  );
  const [isOpen, setIsOpen] = useState(false);

  // 🚨 The Fix: Derive active state during render instead of using useEffect
  // This acts as a single source of truth and prevents cascading re-renders
  const activeRange = value !== undefined ? value : range;

  const handleMonthClick = (
    month: number,
    year: number,
    isStartPicker: boolean,
  ) => {
    let newRange: MonthRange;

    if (isStartPicker) {
      newRange = {
        start: { month, year },
        end: activeRange.end,
      };
    } else {
      if (!activeRange.start) {
        newRange = {
          start: { month, year },
          end: null,
        };
      } else {
        const startDate = new Date(
          activeRange.start.year,
          activeRange.start.month,
        );
        const endDate = new Date(year, month);

        if (endDate < startDate) {
          // Swap if end is before start
          newRange = {
            start: { month, year },
            end: activeRange.start,
          };
        } else {
          newRange = {
            ...activeRange,
            end: { month, year },
          };
        }
      }
    }

    setRange(newRange);
    onChange?.(newRange);
  };

  const isMonthInRange = (month: number, year: number) => {
    if (!activeRange.start) return false;

    const current = new Date(year, month);
    const start = new Date(activeRange.start.year, activeRange.start.month);

    if (!activeRange.end) {
      return current.getTime() === start.getTime();
    }

    const end = new Date(activeRange.end.year, activeRange.end.month);
    return current >= start && current <= end;
  };

  const isMonthStart = (month: number, year: number) => {
    return (
      activeRange.start?.month === month && activeRange.start?.year === year
    );
  };

  const isMonthEnd = (month: number, year: number) => {
    return activeRange.end?.month === month && activeRange.end?.year === year;
  };

  const formatRange = () => {
    if (!activeRange.start) return placeholder;

    const startStr = `${MONTHS[activeRange.start.month]} ${activeRange.start.year}`;

    if (!activeRange.end) return startStr;

    const endStr = `${MONTHS[activeRange.end.month]} ${activeRange.end.year}`;
    return `${startStr} - ${endStr}`;
  };

  const handleClear = () => {
    const newRange = { start: null, end: null };
    setRange(newRange);
    onChange?.(newRange);
  };

  // Generate year options based on the range
  const getYearOptions = () => {
    const years = [];
    const { start, end } = yearRange;

    for (let i = start; i <= end; i++) {
      years.push(i);
    }
    return years;
  };

  // Get current display years for the dropdowns
  const getStartYear = () => activeRange.start?.year || currentYear;
  const getEndYear = () => activeRange.end?.year || currentYear;

  // Update year when dropdown changes
  const handleStartYearChange = (year: number) => {
    if (activeRange.start) {
      const newRange = {
        ...activeRange,
        start: { ...activeRange.start, year },
      };
      setRange(newRange);
      onChange?.(newRange);
    }
  };

  const handleEndYearChange = (year: number) => {
    if (activeRange.end) {
      const newRange = {
        ...activeRange,
        end: { ...activeRange.end, year },
      };
      setRange(newRange);
      onChange?.(newRange);
    }
  };

  // Quick select presets
  const quickSelectRanges = [
    {
      label: 'Last 3 months',
      getRange: () => {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 2);
        return {
          start: { month: start.getMonth(), year: start.getFullYear() },
          end: { month: end.getMonth(), year: end.getFullYear() },
        };
      },
    },
    {
      label: 'Last 6 months',
      getRange: () => {
        const end = new Date();
        const start = new Date();
        start.setMonth(start.getMonth() - 5);
        return {
          start: { month: start.getMonth(), year: start.getFullYear() },
          end: { month: end.getMonth(), year: end.getFullYear() },
        };
      },
    },
    {
      label: 'This year',
      getRange: () => {
        const year = currentYear;
        return {
          start: { month: 0, year },
          end: { month: 11, year },
        };
      },
    },
    {
      label: 'Last year',
      getRange: () => {
        const year = currentYear - 1;
        return {
          start: { month: 0, year },
          end: { month: 11, year },
        };
      },
    },
  ];

  const handleQuickSelect = (getRange: () => MonthRange) => {
    const newRange = getRange();
    setRange(newRange);
    onChange?.(newRange);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn(
            'max-w-md justify-start text-left font-normal',
            !activeRange.start && 'text-muted-foreground',
            disabled && 'opacity-50 cursor-not-allowed',
          )}
        >
          <Calendar className="mr-2 h-4 w-4" />
          {formatRange()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Card className="border-0 shadow-none py-4">
          <div className="px-4">
            {/* Quick Select Presets */}
            <div className="mb-4">
              <label className="text-xs font-medium text-muted-foreground mb-2 block">
                Quick Select
              </label>
              <div className="grid grid-cols-2 gap-2">
                {quickSelectRanges.map((preset, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="text-xs h-8"
                    onClick={() => handleQuickSelect(preset.getRange)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Start Month Picker */}
              <div>
                <div className="mb-3">
                  <label className="text-xs font-medium text-muted-foreground mb-2 block">
                    Start Month
                  </label>
                  <select
                    value={getStartYear()}
                    onChange={(e) =>
                      handleStartYearChange(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {getYearOptions().map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map((monthName, monthIndex) => {
                    const isSelected = isMonthStart(monthIndex, getStartYear());
                    const inRange = isMonthInRange(monthIndex, getStartYear());

                    return (
                      <button
                        key={monthIndex}
                        onClick={() =>
                          handleMonthClick(monthIndex, getStartYear(), true)
                        }
                        className={cn(
                          'px-2 py-2 text-xs rounded-md transition-colors',
                          'hover:bg-accent hover:text-accent-foreground',
                          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                          inRange &&
                            !isSelected &&
                            'bg-blue-100 text-blue-800 border border-blue-200',
                          isSelected &&
                            'bg-blue-600 text-white hover:bg-blue-700 font-medium',
                        )}
                      >
                        {monthName}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* End Month Picker */}
              <div>
                <div className="mb-3">
                  <label className="text-xs font-medium text-muted-foreground mb-2 block">
                    End Month
                  </label>
                  <select
                    value={getEndYear()}
                    onChange={(e) =>
                      handleEndYearChange(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {getYearOptions().map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {MONTHS.map((monthName, monthIndex) => {
                    const isSelected = isMonthEnd(monthIndex, getEndYear());
                    const inRange = isMonthInRange(monthIndex, getEndYear());

                    return (
                      <button
                        key={monthIndex}
                        onClick={() =>
                          handleMonthClick(monthIndex, getEndYear(), false)
                        }
                        className={cn(
                          'px-2 py-2 text-xs rounded-md transition-colors',
                          'hover:bg-accent hover:text-accent-foreground',
                          'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                          inRange &&
                            !isSelected &&
                            'bg-blue-100 text-blue-800 border border-blue-200',
                          isSelected &&
                            'bg-blue-600 text-white hover:bg-blue-700 font-medium',
                        )}
                      >
                        {monthName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end pt-4 mt-4 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                disabled={!activeRange.start}
              >
                Clear
              </Button>
            </div>
          </div>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
