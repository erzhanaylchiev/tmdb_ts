import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetSearchQuery = (params: SEARCH.GetSearchRequest) => {
  return useQuery<SEARCH.GetSearchResponse, Error>({
    queryKey: [`/search/multi`, params],
    queryFn: async () => {
      const response = await api.get(`/search/multi`, params);
      return response.data;
    },
  });
};

export { useGetSearchQuery };
