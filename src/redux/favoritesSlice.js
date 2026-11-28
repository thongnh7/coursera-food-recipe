import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [], // Updated to handle favorite articles
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const recipe = action.payload;
      // my own recipes have no idFood, those use the title instead
      const existingIndex = state.favoriterecipes.findIndex((item) =>
        recipe.idFood ? item.idFood === recipe.idFood : item.title === recipe.title
      );
      if (existingIndex >= 0) {
        state.favoriterecipes.splice(existingIndex, 1); // already there -> remove
      } else {
        state.favoriterecipes.push(recipe);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
