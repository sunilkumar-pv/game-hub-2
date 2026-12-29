
import { GameQuery } from "../App";
import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/api-client";
import { FetchResponse } from '../services/api-client'

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string; 
  background_image: string;
  parent_platforms?: { platform: Platform }[];
  metacritic: number | null;
  rating_top: number; 
}


const useGames = (gameQuery: GameQuery) =>
  useQuery<FetchResponse<Game>, Error>({
    queryKey: ['games', gameQuery],
    queryFn:  () => apiClient
             .get<FetchResponse<Game>>('/games', {
              params: { 
                    genres: gameQuery.genre?.id, 
                    parents_platforms: gameQuery.platform?.id,
                    ordering: gameQuery.sortOrder,
                    search: gameQuery.searchText
                  }
             }).then((res)=> res.data)
  })
 
export default useGames;

// function FetchResponse<T>(arg0: string, arg1: { params: { genres: number | undefined; platforms: number | undefined; ordering: string; search: string; }; }) {
//   throw new Error("Function not implemented.");
// }
