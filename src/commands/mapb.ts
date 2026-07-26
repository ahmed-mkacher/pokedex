import { State } from "../state.js";

export async function mapb_command(state: State) {
  if (state.previousLocationsURL === null) {
    console.log("you're on the first page");
    return;
  }

  const result = await state.pokeapi.fetchLocations(state.previousLocationsURL);
  state.nextLocationsURL = result.next;
  state.previousLocationsURL = result.previous;

  for (const res of result.results)
    console.log(res.name);

  return;
}
