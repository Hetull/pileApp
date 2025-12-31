import { RootState } from '../store';

export const selectFavourites = (state: RootState) =>
  Object.values(state.favourites.items);

export const selectIsFavourite = (id: string) => (state: RootState) =>
  Boolean(state.favourites.items[id]);
