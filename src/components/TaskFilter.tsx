import { FilterType } from '@/types/task';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const TaskFilter = ({ currentFilter, onFilterChange, counts }: TaskFilterProps) => {
  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: counts.all },
    { value: 'active', label: 'Active', count: counts.active },
    { value: 'completed', label: 'Completed', count: counts.completed },
  ];

  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={currentFilter === filter.value ? 'default' : 'outline'}
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "transition-all",
            currentFilter === filter.value && "shadow-md"
          )}
        >
          {filter.label}
          <span className="ml-2 px-2 py-0.5 rounded-full bg-background/20 text-xs font-semibold">
            {filter.count}
          </span>
        </Button>
      ))}
    </div>
  );
};
