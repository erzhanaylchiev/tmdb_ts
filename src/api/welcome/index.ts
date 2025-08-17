import { useQuery } from "@tanstack/react-query";
import { api } from "..";
import { GetWelcomeResponse } from "./index";

const useGetWelcomeQuery = () => {
  return useQuery<GetWelcomeResponse, Error>({
    queryKey: ["movie-upcoming"],
    queryFn: async () => {
      const response = await api.get<GetWelcomeResponse>("/movie/upcoming");
      return response.data;
    },
  });
};

export { useGetWelcomeQuery };
