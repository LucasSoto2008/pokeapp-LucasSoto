import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { statLabels, typeColors } from "../constants/theme";

const StatRow = ({ statName, baseStat, primaryType }) => {
  const porcentaje = Math.min((baseStat / 255) * 100, 100);
  const label = statLabels[statName] ?? statName.toUpperCase();

  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statNum}>{baseStat}</Text>
      <View style={styles.statBarBg}>
        <View
          style={[
            styles.statBarFill,
            {
              width: `${porcentaje}%`,
              backgroundColor: typeColors[primaryType] ?? "#6890F0",
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  statLabel: {
    width: 40,
    fontSize: 12,
    fontWeight: "bold",
    color: "#999",
  },
  statNum: {
    width: 32,
    fontSize: 12,
    textAlign: "right",
    color: "#333",
  },
  statBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: "#e0e0e0",
    borderRadius: 4,
    marginLeft: 8,
    overflow: "hidden",
  },
  statBarFill: {
    height: 6,
    borderRadius: 4,
  },
});

export default StatRow;
