'use client';

import { useRouter } from 'next/navigation';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type ProductSortProps = {
  sort: 'asc' | 'desc';
};

const sortOptions = [
  { value: 'asc', label: 'Price: Low to High' },
  { value: 'desc', label: 'Price: High to Low' },
];

export default function ProductSort({ sort }: ProductSortProps) {
  const router = useRouter();

  function handleSortChange(value: string | null) {
    if (value !== 'asc' && value !== 'desc') return;

    router.replace(`/sorted-products?sort=${value}`, {
      scroll: false,
    });
  }

  return (
    <Select value={sort} onValueChange={handleSortChange} items={sortOptions}>
      <SelectTrigger className="w-[200px]" aria-label="Sort products">
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="asc">Price: Low to High</SelectItem>
        <SelectItem value="desc">Price: High to Low</SelectItem>
      </SelectContent>
    </Select>
  );
}