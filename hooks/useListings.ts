import { useQuery } from '@tanstack/react-query';
import { getListings } from '@/services/listing.service';
import { ListingCategory } from '@/types/listing.types';

export const useListings = (
  category: ListingCategory | 'all' = 'all',
  query: string = '',
  location: string = 'Pune',
  time: string = 'Any Time',
) => {
  return useQuery({
    queryKey: ['listings', category, query, location, time],
    queryFn: () => getListings(category, query, location, time),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
