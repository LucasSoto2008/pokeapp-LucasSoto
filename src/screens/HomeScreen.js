import React, { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { getPokemons, getPokemonDetails } from "../services/pokeApi";
import PokemonListItem from "../components/PokemonListItem";

const HomeScreen = () => {
  const navigation = useNavigation();
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const data = await getPokemons();
        setPokemons(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPokemons();
  }, []);

  const handleSelectPokemon = async (name) => {
    setLoading(true);
    try {
      const details = await getPokemonDetails(name);
      setSelectedPokemon(details);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.listContainer}>
        <Text style={styles.title}>Lista de pokemons</Text>
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <PokemonListItem
              name={item.name}
              onPress={() => handleSelectPokemon(item.name)}
            />
          )}
        />
      </View>

      <View style={styles.previewContainer}>
        <Text style={styles.title}>Detalles del pokemon</Text>

        {loading ? (
          <Text>Cargando...</Text>
        ) : selectedPokemon ? (
          <View style={styles.previewContent}>
            <Image
              style={styles.previewImage}
              source={{
                uri: selectedPokemon?.sprites?.front_default,
              }}
            />
            <Text style={styles.previewName}>{selectedPokemon.name}</Text>
            <Pressable
              style={styles.detailsBtn}
              onPress={() => {
                navigation.navigate("Detalles", {
                  pokemon: selectedPokemon,
                });
              }}
            >
              <Text style={styles.detailsBtnText}>Ver detalles</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.emptyText}>
            Selecciona un pokemon para ver sus detalles
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContainer: {
    flex: 0.7,
    backgroundColor: "#FF5A5F",
    padding: 16,
  },
  previewContainer: {
    flex: 0.3,
    backgroundColor: "#3498DB",
    padding: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginBottom: 10,
  },
  previewContent: {
    alignItems: "center",
  },
  previewImage: {
    width: 100,
    height: 100,
  },
  previewName: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textTransform: "capitalize",
    marginVertical: 4,
  },
  detailsBtn: {
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 5,
  },
  detailsBtnText: {
    color: "#3498DB",
    fontWeight: "bold",
  },
  emptyText: {
    color: "white",
    opacity: 0.8,
    textAlign: "center",
    marginTop: 20,
  },
});

export default HomeScreen;
