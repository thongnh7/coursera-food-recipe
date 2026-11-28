import {
    View,
    Text,
    ScrollView,
    Image,
    StyleSheet,
    TouchableOpacity,
  } from "react-native";
  import React from "react";
  import { useNavigation, useRoute } from "@react-navigation/native";
  import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
  } from "react-native-responsive-screen";
  import { useDispatch, useSelector } from "react-redux";
  import { toggleFavorite } from "../redux/favoritesSlice";

  export default function CustomRecipesScreen() {
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const route = useRoute();
    const { recipe } = route.params || {}; // Pass the  object as a parameter

    const favoriteRecipe = useSelector(
      (state) => state.favorites.favoriterecipes
    );

    // custom recipes have no idFood, so match them by title
    const isFavourite = favoriteRecipe.some(
      (fav) => !fav.idFood && recipe && fav.title === recipe.title
    );

    if (!recipe) {
      return (
        <View style={styles.container}>
          <Text style={styles.recipeTitle}>No Recipe Details Available</Text>
        </View>
      );
    }

    // ingredients and steps are just text from the form, one per line
    const ingredientList = (recipe.ingredients || "")
      .split("\n")
      .map((x) => x.trim())
      .filter((x) => x);
    const steps = (recipe.description || "")
      .split("\n")
      .map((x) => x.trim())
      .filter((x) => x);

    const handleToggleFavorite = () => {
      dispatch(toggleFavorite(recipe)); // Adjust the action to handle recipe
    };

    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent} testID="scrollContent"
      >
        {/* Recipe Image */}
        <View style={styles.imageContainer} testID="imageContainer">
        {recipe.image ? (
            <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
          ) : (
            <View style={[styles.recipeImage, styles.noImage]}>
              <Text style={{ color: "#9CA3AF" }}>No image</Text>
            </View>
          )}
        </View>
        <View
          style={styles.topButtonsContainer} testID="topButtonsContainer"
        >
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleToggleFavorite}
            style={styles.favoriteButton}
          >
            <Text style={{ fontSize: hp(2.2), color: "red" }}>{isFavourite ? "♥" : "♡"}</Text>
          </TouchableOpacity>
        </View>

        {/* Recipe Details */}
        <View style={styles.contentContainer} testID="contentContainer">
        <Text style={styles.recipeTitle}>{recipe.title}</Text>

  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>Ingredients</Text>
    {ingredientList.length === 0 ? (
      <Text style={styles.contentText}>No ingredients added.</Text>
    ) : (
      ingredientList.map((ing, i) => (
        <View key={i} style={styles.ingredientItem}>
          <View style={styles.ingredientBullet} />
          <Text style={styles.contentText}>{ing}</Text>
        </View>
      ))
    )}
  </View>

  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>Instructions</Text>
    {steps.map((step, i) => (
      <Text key={i} style={[styles.contentText, { marginBottom: hp(1) }]}>
        {steps.length > 1 ? i + 1 + ". " : ""}
        {step}
      </Text>
    ))}
  </View>
        </View>
      </ScrollView>
    );
  }

  const styles = StyleSheet.create({
    container: {
      backgroundColor: "white",
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 30,
    },
    imageContainer: {
      flexDirection: "row",
      justifyContent: "center",
    },
    recipeImage: {
      width: wp(98),
      height: hp(50),
      borderRadius: 35,
      borderBottomLeftRadius: 40,
      borderBottomRightRadius: 40,
      marginTop: 4,
    },
    noImage: {
      backgroundColor: "#F3F4F6",
      justifyContent: "center",
      alignItems: "center",
    },
    contentContainer: {
      paddingHorizontal: wp(4),
      paddingTop: hp(4),
    },
    recipeTitle: {
      fontSize: hp(3),
      fontWeight: "bold",
      color: "#4B5563",
      marginBottom: hp(2),
    },
    sectionContainer: {
      marginBottom: hp(2),
    },
    sectionTitle: {
      fontSize: hp(2.5),
      fontWeight: "bold",
      color: "#4B5563",
      marginBottom: hp(1),
    },
    topButtonsContainer: {
      width: "100%",
      position: "absolute",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: hp(4),
    },
    backButton: {
      padding: 8,
      borderRadius: 50,
      marginLeft: wp(5),
      backgroundColor: "white",
    },
    favoriteButton: {
      padding: 8,
      borderRadius: 50,
      marginRight: wp(5),
      backgroundColor: "white",
    },
    contentText: {
      fontSize: hp(1.6),
      color: "#4B5563",
    },
    ingredientItem: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: hp(1),
      padding: 10,
      backgroundColor: "#FFF9E1",
      borderRadius: 8,
    },
    ingredientBullet: {
      backgroundColor: "#FFD700",
      borderRadius: 50,
      height: hp(1.5),
      width: hp(1.5),
      marginRight: wp(2),
    },
  });
