import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type FavouriteEvent = {
  id: string;
  image: any;
  title: string;
  city: string;
  country: string;
  date: string;
  price: string;
  tags: string[];
};

type FavouritesState = {
  items: Record<string, FavouriteEvent>;
};

const initialState: FavouritesState = {
  items: {},
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite: (state, action: PayloadAction<FavouriteEvent>) => {
      const id = action.payload.id;

      if (state.items[id]) {
        delete state.items[id]; // 👈 remove only that post
      } else {
        state.items[id] = action.payload; // 👈 add only that post
      }
    },
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
