import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { typeColors } from "../constants/colors";

export default function DetallesScreen({ route }) {
  const navigation = useNavigation();
  const { pokemon } = route.params;

  const descripcion =
    pokemon.speciesData?.flavor_text_entries
      ?.find((e) => e.language.name === "en")
      ?.flavor_text.replace(/\f/g, " ") ?? "Sin descripción.";

  const numero = String(pokemon.id).padStart(3, "0");

  const statLabels = {
    hp: "HP", attack: "ATK", defense: "DEF",
    "special-attack": "SpA", "special-defense": "SpD", speed: "SPD",
  };

  return (
    <View style={det.wrapper}>
      <View style={det.header}>
        <Pressable onPress={() => navigation.goBack()} style={det.backBtn}>
          <Text style={det.backArrow}>←</Text>
        </Pressable>
        <Text style={det.nombre}>{pokemon.name}</Text>
        <Text style={det.numero}>#{numero}</Text>
      </View>

      <View style={det.spriteContainer}>
        <Image
          style={det.sprite}
          source={{ uri: pokemon.sprites.front_default }}
        />
      </View>

      <ScrollView style={det.card} contentContainerStyle={det.cardContent}>
        <View style={det.tipos}>
          {pokemon.types.map((t) => (
            <View
              key={t.type.name}
              style={[det.tipoBadge, { backgroundColor: typeColors[t.type.name] ?? "#888" }]}
            >
              <Text style={det.tipoTexto}>
                {t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1)}
              </Text>
            </View>
          ))}
        </View>

        <Text style={det.sectionTitle}>About</Text>
        <View style={det.aboutRow}>
          <View style={det.aboutItem}>
            <Text style={det.aboutValue}>{pokemon.weight / 10} kg</Text>
            <Text style={det.aboutLabel}>Weight</Text>
          </View>
          <View style={det.aboutDivider} />
          <View style={det.aboutItem}>
            <Text style={det.aboutValue}>{pokemon.height / 10} m</Text>
            <Text style={det.aboutLabel}>Height</Text>
          </View>
          <View style={det.aboutDivider} />
          <View style={det.aboutItem}>
            {pokemon.abilities.slice(0, 2).map((a) => (
              <Text key={a.ability.name} style={det.aboutValue}>
                {a.ability.name.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
              </Text>
            ))}
            <Text style={det.aboutLabel}>Abilities</Text>
          </View>
        </View>

        <Text style={det.descripcion}>{descripcion}</Text>

        <Text style={det.sectionTitle}>Base Stats</Text>
        {pokemon.stats.map((s) => {
          const porcentaje = Math.min((s.base_stat / 255) * 100, 100);
          const label = statLabels[s.stat.name] ?? s.stat.name.toUpperCase();
          return (
            <View key={s.stat.name} style={det.statRow}>
              <Text style={det.statLabel}>{label}</Text>
              <Text style={det.statNum}>{s.base_stat}</Text>
              <View style={det.statBarBg}>
                <View
                  style={[
                    det.statBarFill,
                    {
                      width: `${porcentaje}%`,
                      backgroundColor: typeColors[pokemon.types[0].type.name] ?? "#6890F0",
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const det = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#9B9BC8" },
  header: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, paddingTop: 48, paddingBottom: 8,
  },
  backBtn: { marginRight: 8 },
  backArrow: { fontSize: 24, color: "white", fontWeight: "bold" },
  nombre: { fontSize: 24, fontWeight: "bold", color: "white", textTransform: "capitalize", flex: 1 },
  numero: { fontSize: 16, color: "white", opacity: 0.8 },
  spriteContainer: { alignItems: "center", paddingVertical: 12 },
  sprite: { width: 180, height: 180 },
  card: { flex: 1, backgroundColor: "white", borderTopLeftRadius: 32, borderTopRightRadius: 32 },
  cardContent: { padding: 24, paddingBottom: 40 },
  tipos: { flexDirection: "row", justifyContent: "center", gap: 8, marginBottom: 12 },
  tipoBadge: { paddingHorizontal: 16, paddingVertical: 4, borderRadius: 20 },
  tipoTexto: { color: "white", fontWeight: "bold", fontSize: 13 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", textAlign: "center", marginBottom: 12, color: "#333" },
  aboutRow: { flexDirection: "row", justifyContent: "space-around", marginBottom: 16 },
  aboutItem: { alignItems: "center", flex: 1 },
  aboutValue: { fontWeight: "bold", fontSize: 14, color: "#333" },
  aboutLabel: { fontSize: 11, color: "#999", marginTop: 4 },
  aboutDivider: { width: 1, backgroundColor: "#e0e0e0" },
  descripcion: { textAlign: "center", color: "#555", fontSize: 13, lineHeight: 20, marginBottom: 20, paddingHorizontal: 8 },
  statRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  statLabel: { width: 40, fontSize: 12, fontWeight: "bold", color: "#999" },
  statNum: { width: 32, fontSize: 12, textAlign: "right", color: "#333" },
  statBarBg: { flex: 1, height: 6, backgroundColor: "#e0e0e0", borderRadius: 4, marginLeft: 8, overflow: "hidden" },
  statBarFill: { height: 6, borderRadius: 4 },
});