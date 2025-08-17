import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetTrendingQuery = () => {
  return useQuery<TRENDING.GetTrendingResponse, Error>({
    queryKey: [`/trending/movie/day`],
    queryFn: async () => {
      const response = await api.get(`/trending/movie/day`);
      return response.data;
    },
  });
};

export { useGetTrendingQuery };
