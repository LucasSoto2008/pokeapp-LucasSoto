import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

const PokemonListItem = ({ name, onPress }) => {
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <Text style={styles.itemName}>{name}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.2)",
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 4,
    borderRadius: 8,
  },
  itemName: {
    color: "white",
    fontSize: 16,
    textTransform: "capitalize",
    fontWeight: "500",
  },
});

export default PokemonListItem;
