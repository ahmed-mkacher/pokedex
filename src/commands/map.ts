import { State } from "../state.js";

export async function map_command(state: State) {
  const result = await state.pokeapi.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = result.next;
  state.previousLocationsURL = result.previous;

  for (const res of result.results)
    console.log(res.name);

  return;
}
