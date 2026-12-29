
import { create } from 'zustand';
import { mountStoreDevtool } from 'simple-zustand-devtools';

interface GameQuery {
  genreId?: number;
  platformId?: number;
  sortOrder?: string;
  searchText?: string;
}

interface GameQueryStore {
    gameQuery: GameQuery;
    setSearchText: (searchText: string) => void;
    setGenreId: (genreId: number) => void;
    setPlatformId: (platformId: number) => void;
    setSortOrder: (sortOrder: string) => void;
}

const useGameQueryStore = create<GameQueryStore>((set) => ({
    gameQuery: {},
    setSearchText: (searchText) => set((state) => ({
        gameQuery: { ...state.gameQuery, searchText }
    })),
    setGenreId: (genreId) => set((state) => ({
        gameQuery: { ...state.gameQuery, genreId }
    })),
    setPlatformId: (platformId) => set((state) => ({
        gameQuery: { ...state.gameQuery, platformId }
    })),
    setSortOrder: (sortOrder) => set((state) => ({
        gameQuery: { ...state.gameQuery, sortOrder }
    }))
}));
 
// if(process.env.NODE_ENV === 'development')
//     mountStoreDevtool('GameQueryStore', useGameQueryStore);
// npm i @types/node this is not working so commented out due version 
// consistency , so cant see in browser inspect state actions 

export default useGameQueryStore;
