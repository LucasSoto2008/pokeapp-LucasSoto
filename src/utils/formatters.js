export const formatDescription = (speciesData) => {
  return (
    speciesData?.flavor_text_entries
      ?.find((e) => e.language.name === "en")
      ?.flavor_text.replace(/\f/g, " ") ?? "Sin descripción."
  );
};

export const formatPokemonNumber = (id) => {
  return String(id).padStart(3, "0");
};

export const capitalize = (str) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const formatAbilityName = (name) => {
  return name
    .split("-")
    .map((w) => capitalize(w))
    .join(" ");
};
