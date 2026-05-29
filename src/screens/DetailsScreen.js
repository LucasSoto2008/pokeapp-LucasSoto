import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { typeColors } from "../constants/theme";
import {
  formatDescription,
  formatPokemonNumber,
  formatAbilityName,
} from "../utils/formatters";
import TypeBadge from "../components/TypeBadge";
import StatRow from "../components/StatRow";

const DetailsScreen = ({ route }) => {
  const navigation = useNavigation();
  const { pokemon } = route.params;

  const descripcion = formatDescription(pokemon.speciesData);
  const numero = formatPokemonNumber(pokemon.id);
  const primaryType = pokemon.types[0].type.name;

  return (
    <View style={[styles.wrapper, { backgroundColor: typeColors[primaryType] ?? "#9B9BC8" }]}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </Pressable>
        <Text style={styles.nombre}>{pokemon.name}</Text>
        <Text style={styles.numero}>#{numero}</Text>
      </View>

      <View style={styles.spriteContainer}>
        <Image
          style={styles.sprite}
          source={{ uri: pokemon.sprites.front_default }}
        />
      </View>

      <ScrollView style={styles.card} contentContainerStyle={styles.cardContent}>
        <View style={styles.tipos}>
          {pokemon.types.map((t) => (
            <TypeBadge key={t.type.name} type={t.type.name} />
          ))}
        </View>

        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.aboutRow}>
          <View style={styles.aboutItem}>
            <Text style={styles.aboutValue}>{pokemon.weight / 10} kg</Text>
            <Text style={styles.aboutLabel}>Weight</Text>
          </View>
          <View style={styles.aboutDivider} />
          <View style={styles.aboutItem}>
            <Text style={styles.aboutValue}>{pokemon.height / 10} m</Text>
            <Text style={styles.aboutLabel}>Height</Text>
          </View>
          <View style={styles.aboutDivider} />
          <View style={styles.aboutItem}>
            {pokemon.abilities.slice(0, 2).map((a) => (
              <Text key={a.ability.name} style={styles.aboutValue}>
                {formatAbilityName(a.ability.name)}
              </Text>
            ))}
            <Text style={styles.aboutLabel}>Abilities</Text>
          </View>
        </View>

        <Text style={styles.descripcion}>{descripcion}</Text>

        <Text style={styles.sectionTitle}>Base Stats</Text>
        {pokemon.stats.map((s) => (
          <StatRow
            key={s.stat.name}
            statName={s.stat.name}
            baseStat={s.base_stat}
            primaryType={primaryType}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 8,
  },
  backBtn: { marginRight: 8 },
  backArrow: { fontSize: 24, color: "white", fontWeight: "bold" },
  nombre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    textTransform: "capitalize",
    flex: 1,
  },
  numero: { fontSize: 16, color: "white", opacity: 0.8 },
  spriteContainer: { alignItems: "center", paddingVertical: 12 },
  sprite: { width: 180, height: 180 },
  card: {
    flex: 1,
    backgroundColor: "white",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  cardContent: { padding: 24, paddingBottom: 40 },
  tipos: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
    color: "#333",
  },
  aboutRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  aboutItem: { alignItems: "center", flex: 1 },
  aboutValue: { fontWeight: "bold", fontSize: 14, color: "#333" },
  aboutLabel: { fontSize: 11, color: "#999", marginTop: 4 },
  aboutDivider: { width: 1, backgroundColor: "#e0e0e0" },
  descripcion: {
    textAlign: "center",
    color: "#555",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
});

export default DetailsScreen;
