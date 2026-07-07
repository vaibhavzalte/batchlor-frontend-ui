import { useQuery } from '@tanstack/react-query';
import { getListings } from '@/services/listing.service';
import { ListingCategory } from '@/types/listing.types';

export const useListings = (category: ListingCategory | 'all' = 'all', query: string = '') => {
  return useQuery({
    queryKey: ['listings', category, query],
    queryFn: () => getListings(category, query),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
