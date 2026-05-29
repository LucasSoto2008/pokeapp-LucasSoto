import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";

import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  NavigationContainer,
  useNavigation,
} from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

const typeColors = {
  normal: "#A8A878", fire: "#F08030", water: "#6890F0",
  electric: "#F8D030", grass: "#78C850", ice: "#98D8D8",
  fighting: "#C03028", poison: "#A040A0", ground: "#E0C068",
  flying: "#A890F0", psychic: "#F85888", bug: "#A8B820",
  rock: "#B8A038", ghost: "#705898", dragon: "#7038F8",
  dark: "#705848", steel: "#B8B8D0", fairy: "#EE99AC",
};

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    const getPokemons = async () => {
      try {
        const res = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=20"
        );
        const data = await res.json();
        setPokemons(data.results);
      } catch (error) {
        console.error("error en funcion getPokemons", error);
      }
    };
    getPokemons();
  }, []);

  const getPokemon = async (nombre) => {
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nombre}`
      );
      const data = await res.json();
      const speciesRes = await fetch(data.species.url);
      const speciesData = await speciesRes.json();
      setPokemon({ ...data, speciesData });
    } catch (error) {
      console.error("error en funcion getPokemon", error);
    }
  };

  const Home = () => {
    const navigation = useNavigation();

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.arriba}>
          <Text>Lista de pokemons</Text>

          <FlatList
            data={pokemons}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  getPokemon(item.name);
                }}
              >
                <Text>{item.name}</Text>
              </Pressable>
            )}
          />
        </View>

        <View style={styles.abajo}>
          <Text>Detalles del pokemon</Text>

          {pokemon ? (
            <View>
              <Image
                style={{ width: 150, height: 150 }}
                source={{
                  uri: pokemon?.sprites?.front_default,
                }}
              />

              <Text>{pokemon.name}</Text>

              <Pressable
                onPress={() => {
                  navigation.navigate("Detalles", {
                    pokemon: pokemon,
                  });
                }}
              >
                <Text>Ver detalles</Text>
              </Pressable>
            </View>
          ) : (
            <Text>
              Selecciona un pokemon para ver sus detalles
            </Text>
          )}
        </View>
      </SafeAreaView>
    );
  };

  const Detalles = ({ route }) => {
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
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Detalles" component={Detalles} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  arriba: {
    flex: 0.7,
    backgroundColor: "red",
  },
  abajo: {
    flex: 0.3,
    backgroundColor: "blue",
  },
});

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