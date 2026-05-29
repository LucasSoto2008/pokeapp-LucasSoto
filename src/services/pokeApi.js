const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemons = async (limit = 20) => {
  try {
    const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    const data = await res.json();
    return data.results;
  } catch (error) {
    console.error("error en funcion getPokemons", error);
    throw error;
  }
};

export const getPokemonDetails = async (name) => {
  try {
    const res = await fetch(`${BASE_URL}/pokemon/${name}`);
    const data = await res.json();
    
    const speciesRes = await fetch(data.species.url);
    const speciesData = await speciesRes.json();
    
    return { ...data, speciesData };
  } catch (error) {
    console.error("error en funcion getPokemonDetails", error);
    throw error;
  }
};
