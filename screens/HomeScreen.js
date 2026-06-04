import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { fetchPokemons, fetchPokemonDetails } from "../services/pokeApi";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getInitialData = async () => {
      const data = await fetchPokemons(20);
      setPokemons(data);
    };
    getInitialData();
  }, []);

  const handleSelectPokemon = async (nombre) => {
    setLoading(true);
    const details = await fetchPokemonDetails(nombre);
    setPokemon(details);
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.arriba}>
        <Text style={styles.titulo}>Lista de pokemons</Text>

        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <Pressable
              style={styles.itemPressable}
              onPress={() => handleSelectPokemon(item.name)}
            >
              <Text style={styles.pokemonName}>{item.name}</Text>
            </Pressable>
          )}
        />
      </View>

      <View style={styles.abajo}>
        <Text style={styles.titulo}>Detalles del pokemon</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#0000ff" />
        ) : pokemon ? (
          <View style={styles.previewContainer}>
            <Image
              style={{ width: 120, height: 120 }}
              source={{
                uri: pokemon?.sprites?.front_default,
              }}
            />

            <Text style={styles.previewName}>{pokemon.name}</Text>

            <Pressable
              style={styles.btnDetalles}
              onPress={() => {
                navigation.navigate("Detalles", { pokemon });
              }}
            >
              <Text style={styles.btnText}>Ver detalles</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.placeholderText}>
            Selecciona un pokemon para ver sus detalles
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  arriba: {
    flex: 0.7,
    backgroundColor: "#ffcad4",
    padding: 16,
  },
  abajo: {
    flex: 0.3,
    backgroundColor: "#b5e2fa",
    padding: 16,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333"
  },
  itemPressable: {
    paddingVertical: 8,
  },
  pokemonName: {
    fontSize: 16,
    textTransform: "capitalize",
  },
  previewContainer: {
    alignItems: "center",
  },
  previewName: {
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  btnDetalles: {
    backgroundColor: "#007fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginTop: 4,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
  placeholderText: {
    fontStyle: "italic",
    color: "#666",
    textAlign: "center"
  },
});