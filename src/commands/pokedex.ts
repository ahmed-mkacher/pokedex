import { State } from "../state.js";

export async function pokdex_command(state: State) {
  console.log("Your Pokedex:")

  for (const pokemon in state.pokedex)
    console.log(` - ${state.pokedex[pokemon].name}`);
}
