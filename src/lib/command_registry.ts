import { catch_command } from "../commands/catch.js";
import { exit_command } from "../commands/exit.js";
import { explore_command } from "../commands/explore.js";
import { help_command } from "../commands/help.js";
import { inspect_command } from "../commands/inspect.js";
import { map_command } from "../commands/map.js";
import { mapb_command } from "../commands/mapb.js";
import { pokdex_command } from "../commands/pokedex.js";
import type { CLICommand } from "../state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: exit_command,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: help_command,
    },
    map: {
      name: "map",
      description: "Display the next 20 location areas",
      callback: map_command,
    },
    mapb: {
      name: "mapb",
      description: "Display the previous 20 lcation areas",
      callback: mapb_command,
    },
    explore: {
      name: "explore <location_name>",
      description: "Show all Pokemon found in area",
      callback: explore_command,
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Throw a Pokeball at a Pokemon to try and catch it",
      callback: catch_command,
    },
    inspect: {
      name: "inspect <pokemon_name>",
      description: "Check details of the Pokemon you have caught",
      callback: inspect_command,
    },
    pokedex: {
      name: "pokdex",
      description: "Show all the Pokemon you have caught",
      callback: pokdex_command,
    },
  };
}
