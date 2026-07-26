import { exit } from "node:process";
import { State } from "../state.js";

export async function exit_command(state: State) {
  console.log("Closing the Pokedex... Goodbye!");
  state.interface.close();
  exit(0);
}
