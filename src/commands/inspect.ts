import { State } from "../state.js";

export async function inspect_command(state: State, ...args: string[]) {
  if (args.length !== 1)
    throw new Error("you must provide a Pokemon name");

  const caught = args[0];
  const pokemon = state.pokedex[caught]

  if (!pokemon)
    throw new Error("you have not caught this pokemon")

  console.log("Name:", pokemon.name);
  console.log("Height:", pokemon.height);
  console.log("Weight:", pokemon.weight);
  console.log("Stats:");

  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const typeInfo of pokemon.types) {
    console.log("  -", typeInfo.type.name);
  }
}
