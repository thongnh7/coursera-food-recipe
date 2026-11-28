import { View, Text, Pressable, Image, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import React from "react";
import {widthPercentageToDP as wp, heightPercentageToDP as hp,} from "react-native-responsive-screen";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeInDown } from "react-native-reanimated";

export default function Recipe({ categories, foods }) {
  const navigation = useNavigation();

  const renderItem = ({ item, index }) => (
<ArticleCard item={item} index={index} navigation={navigation} />
  );

  return (
    <View style={styles.container}>
      <View testID="recipesDisplay">
        {foods.length === 0 ? (
          <Text style={styles.emptyText}>No recipes in this category yet.</Text>
        ) : (
          <FlatList
            data={foods}
            keyExtractor={(item) => item.idFood}
            renderItem={renderItem}
            numColumns={2}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false} // the home screen already scrolls
          />
        )}
      </View>
    </View>
  );
}

const ArticleCard = ({ item, index, navigation }) => {
  // make every other card a bit taller, looks less boring
  let isEven = index % 2 == 0;
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 100).duration(600).springify().damping(12)}
      style={{ flex: 1 }}
    >
      <View
        style={[styles.cardContainer, { paddingLeft: isEven ? 0 : 8, paddingRight: isEven ? 8 : 0 }]} testID="articleDisplay"
      >
        <Pressable onPress={() => navigation.navigate("RecipeDetail", { ...item })}>
          <Image
            source={{ uri: item.recipeImage }}
            style={[styles.articleImage, { height: index % 3 == 0 ? hp(25) : hp(35) }]}
          />
          <Text style={styles.articleText}>
            {item.recipeName.length > 20
              ? item.recipeName.slice(0, 20) + "..."
              : item.recipeName}
          </Text>
          <Text style={styles.articleDescription}>
            {item.cookingDescription && item.cookingDescription.length > 40
              ? item.cookingDescription.slice(0, 40) + "..."
              : item.cookingDescription}
          </Text>
        </Pressable>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: wp(4), // mx-4 equivalent
    marginTop: hp(2),
  },
  title: {
    fontSize: hp(3),
    fontWeight: "600", // font-semibold
    color: "#52525B", // text-neutral-600
    marginBottom: hp(1.5),
  },
  loading: {
    marginTop: hp(20),
  },
  emptyText: {
    fontSize: hp(2),
    color: "#6B7280",
    textAlign: "center",
    marginTop: hp(5),
  },
  cardContainer: {
    justifyContent: "center",
    marginBottom: hp(1.5),
    flex: 1, // Allows cards to grow and fill space evenly
  },
  articleImage: {
    width: "100%",
    borderRadius: 35,
    backgroundColor: "rgba(0, 0, 0, 0.05)", // bg-black/5
  },
  articleText: {
    fontSize: hp(1.5),
    fontWeight: "600", // font-semibold
    color: "#52525B", // text-neutral-600
    marginLeft: wp(2),
    marginTop: hp(0.5),
  },
  articleDescription: {
    fontSize: hp(1.2),
    color: "#6B7280", // gray-500
    marginLeft: wp(2),
    marginTop: hp(0.5),
  },
  row: {
    justifyContent: "space-between", // Align columns evenly
  },
});
