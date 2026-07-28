import { createInterface, type Interface } from "readline";
import { getCommands } from "./lib/command_registry.js";
import { stdin, stdout } from "process";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  interface: Interface;
  commands: Record<string, CLICommand>
  pokeapi: PokeAPI;
  pokedex: Record<string, Pokemon>,
  last_catch: {
    pokemon_name: string;
    streak: number;
  },
  nextLocationsURL: string;
  previousLocationsURL: string | null;
}

export function init_state(cache_ttl: number) {
  return {
    interface: createInterface({
      input: stdin,
      output: stdout,
      prompt: "Pokedex > "
    }),
    commands: getCommands(),
    pokeapi: new PokeAPI(cache_ttl),
    pokedex: {},
    last_catch: {
      pokemon_name: "",
      streak: 1,
    },
    nextLocationsURL: `${PokeAPI.getBaseURL()}/location-area?offset=0`,
    previousLocationsURL: null,
  }
}
