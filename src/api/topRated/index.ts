import { useQuery } from "@tanstack/react-query";
import { api } from "..";

const useGetTopratedQuery = () => {
  return useQuery<TOPRATED.GetTopratedResponse, Error>({
    queryKey: [`/movie/top_rated`],
    queryFn: async () => {
      const response = await api.get(`/movie/top_rated`);
      return response.data;
    },
  });
};

export { useGetTopratedQuery };
