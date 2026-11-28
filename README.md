# FoodRecipe (Foodie)

Final project for the React Native course. Foodie is a small recipe app: you can browse recipes by category, open a recipe to see the details, save the ones you like to favorites and also add your own recipes.

## What's inside

- Welcome screen with the little pizza animation
- Home feed with a horizontal category bar (Beef, Chicken, Dessert, Pasta, Seafood... 14 in total) plus "My Food" and "My Favorites"
- Recipe details: image, ingredients, step by step instructions, prep time, servings, calories and difficulty
- Heart button to add / remove a recipe from favorites (redux)
- My Food: add, edit and delete your own recipes (saved with AsyncStorage). You can paste an image url or pick one from the gallery
- Back button on every screen

## Run it

```
git clone <this repo>
cd FoodRecipe
npm install        # or npm install --force if it complains
npm run web
```

The app runs on port 8081. You can also use `npm start` and open it with Expo Go.

To try it in Snack: go to https://snack.expo.dev, click the `...` menu -> "Import git repository" and paste the link of this repo.

## Notes

- Recipes and categories are hardcoded in `HomeScreen.js`, there is no API.
- Favorites are kept in redux only, so they reset when you reload the app. "My Food" recipes are stored in AsyncStorage so they stay.
- Not every category has recipes yet, the empty ones just show a message.

Built with Expo SDK 51, React Navigation, Redux Toolkit and AsyncStorage.
