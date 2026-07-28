import { State } from "../state.js";

export async function catch_command(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a Pokemon name");
  }

  const prey = args[0];
  console.log(`Throwing a Pokeball at ${prey}...`);
  const pokemon = await state.pokeapi.fetchPokemon(prey);
  let chance = 0;

  if (state.last_catch.pokemon_name === prey) {
    chance = Math.floor(Math.random() * Math.floor(pokemon.base_experience / state.last_catch.streak))
    state.last_catch.streak *= 4;
  } else {
    chance = Math.round(Math.random() * pokemon.base_experience);
    state.last_catch.pokemon_name = prey;
  }

  if (chance === 0) {
    state.pokedex.prey = pokemon;
    console.log(`${pokemon.name} was caught!`)
    state.last_catch = {
      pokemon_name: "",
      streak: 1
    };
    return;
  }

  console.log(`${pokemon.name} escaped!`)
  return;
}
