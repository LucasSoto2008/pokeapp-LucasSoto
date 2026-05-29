import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { typeColors } from "../constants/theme";
import { capitalize } from "../utils/formatters";

const TypeBadge = ({ type }) => {
  return (
    <View
      style={[
        styles.tipoBadge,
        { backgroundColor: typeColors[type] ?? "#888" },
      ]}
    >
      <Text style={styles.tipoTexto}>{capitalize(type)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tipoBadge: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tipoTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 13,
  },
});

export default TypeBadge;
