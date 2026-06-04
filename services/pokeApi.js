const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemons = async (limit = 20) => {
  try {
    const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("error en funcion fetchPokemons", error);
    return [];
  }
};

export const fetchPokemonDetails = async (nombre) => {
  try {
    const res = await fetch(`${BASE_URL}/pokemon/${nombre}`);
    const data = await res.json();
    
    const speciesRes = await fetch(data.species.url);
    const speciesData = await speciesRes.json();
    
    return { ...data, speciesData };
  } catch (error) {
    console.error("error en funcion fetchPokemonDetails", error);
    return null;
  }
};