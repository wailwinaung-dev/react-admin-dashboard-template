import { Input } from '@/components/ui/input';
import { SearchIcon, XCircle } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams, useLocation, useNavigate } from 'react-router';

export function SearchFilter() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const currentSearch = searchParams.get('search') || '';
  const [value, setValue] = useState(currentSearch);

  const handleSearch = () => {
    const trimmed = value.trim();
    const params = new URLSearchParams(searchParams.toString());
    if (trimmed) {
      params.set('search', trimmed);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    navigate(`${location.pathname}?${params.toString()}`);
  };

  const handleClear = () => {
    setValue('');
    const params = new URLSearchParams(searchParams.toString());
    params.delete('search');
    navigate(`${location.pathname}?${params.toString()}`);
  };

  return (
    <div className="relative max-w-sm">
      <Input
        placeholder="Search..."
        className="pl-10 pr-8"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
      />
      <SearchIcon
        onClick={handleSearch}
        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-muted-foreground"
      />
      {value && (
        <XCircle
          onClick={handleClear}
          className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
        />
      )}
    </div>
  );
}
