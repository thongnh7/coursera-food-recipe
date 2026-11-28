import React from "react";
import { useSelector } from "react-redux";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

export default function FavoriteScreen() {
  const navigation = useNavigation();

  // Assuming you have a similar structure for recipes in your Redux store
  const favoriteRecipes = useSelector((state) => state.favorites);
  const favoriteRecipesList = favoriteRecipes?.favoriterecipes || [];
  console.log('favoriteRecipesList',favoriteRecipesList);

  if (favoriteRecipesList.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No favorite recipes yet!</Text>
        {/* add back button */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            backgroundColor: "#2563EB",
            padding: 10,
            borderRadius: 5,
            marginTop: 10,
            width: 100,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff" }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const openRecipe = (item) => {
    // recipes from "My Food" don't have idFood, they use the custom screen
    if (item.idFood) {
      navigation.navigate("RecipeDetail", { ...item });
    } else {
      navigation.navigate("CustomRecipesScreen", { recipe: item });
    }
  };

  const renderItem = ({ item }) => {
    // my own recipes use title/image instead of recipeName/recipeImage
    let name = item.idFood ? item.recipeName : item.title;
    let image = item.idFood ? item.recipeImage : item.image;
    return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => openRecipe(item)}
      testID="favoriteCard"
    >
      <Image source={{ uri: image }} style={styles.recipeImage} />
      <View style={{ flex: 1 }}>
        <Text style={styles.recipeTitle}>
          {name.length > 25 ? name.slice(0, 25) + "..." : name}
        </Text>
        <Text style={styles.recipeCategory}>
          {item.idFood ? item.recipeCategory : "My Food"}
        </Text>
      </View>
    </TouchableOpacity>
    );
  };

  return (
    <>
      {/* Heading */}
      <View testID="FavoriteRecipes">
        <Text
          style={{ fontSize: hp(3.8), marginTop: hp(4), marginLeft: 20, fontWeight: "600", color: "#52525B" }}
        >
          My Favorite Recipes
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          backgroundColor: "#2563EB",
          padding: 10,
          borderRadius: 5,
          marginTop: 10,
          width: 100,
          alignItems: "center",
          marginLeft: 20,
        }}
      >
        <Text style={{ color: "#fff" }}>Go back</Text>
      </TouchableOpacity>

      <FlatList
        data={favoriteRecipesList}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContentContainer}
      />
    </>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: hp(2.5),
    color: "#6B7280", // text-neutral-600
  },
  listContentContainer: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
  },
  cardContainer: {
    backgroundColor: "white",
    marginBottom: hp(2),
    padding: wp(4),
    borderRadius: 10,
    elevation: 3, // For Android shadow
    shadowColor: "#000", // For iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  recipeImage: {
    width: wp(20),
    height: wp(20),
    borderRadius: 10,
    marginRight: wp(4),
  },
  recipeTitle: {
    fontSize: hp(2),
    fontWeight: "bold",
    color: "#4B5563", // text-neutral-700
  },
  recipeCategory: {
    fontSize: hp(1.6),
    color: "#9CA3AF",
    marginTop: 4,
  },
});
