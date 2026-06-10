import { useQuery, useQueryClient, QueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

export interface MenuMaster {
  isDashboardDrawerOpened: boolean;
}

const initialState: MenuMaster = {
  isDashboardDrawerOpened: false
};

const endpoints = {
  key: 'api/menu',
  master: 'master'
};

export function useGetMenuMaster() {
  const { data, isLoading } = useQuery<MenuMaster>({
    queryKey: [endpoints.key + endpoints.master],
    queryFn: () => initialState,
    staleTime: Infinity
  });

  const memoizedValue = useMemo(
    () => ({
      menuMaster: data,
      menuMasterLoading: isLoading
    }),
    [data, isLoading]
  );

  return memoizedValue;
}

export function handlerDrawerOpen(isDashboardDrawerOpened: boolean, queryClient: QueryClient) {
  queryClient.setQueryData([endpoints.key + endpoints.master], (currentMenuMaster: MenuMaster | undefined) => {
    return { ...currentMenuMaster, isDashboardDrawerOpened } as MenuMaster;
  });
}
