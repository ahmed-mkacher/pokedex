import { createInterface, type Interface } from "readline";
import { getCommands } from "./lib/command_registry.js";
import { stdin, stdout } from "process";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => Promise<void>;
};

export type State = {
  interface: Interface;
  commands: Record<string, CLICommand>
  pokeapi: PokeAPI;
  nextLocationsURL: string;
  previousLocationsURL: string | null;
}

export function init_state() {
  return {
    interface: createInterface({
      input: stdin,
      output: stdout,
      prompt: "Pokedex > "
    }),
    commands: getCommands(),
    pokeapi: new PokeAPI(),
    nextLocationsURL: `${PokeAPI.getBaseURL()}/location-area?offset=0`,
    previousLocationsURL: null,
  }
}
