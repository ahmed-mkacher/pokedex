import { createInterface, type Interface } from "readline";
import { getCommands } from "./lib/command_registry.js";
import { stdin, stdout } from "process";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};

export type State = {
  interface: Interface;
  commands: Record<string, CLICommand>
}

export function init_state() {
  return {
    interface: createInterface({
      input: stdin,
      output: stdout,
      prompt: "Pokedex > "
    }),
    commands: getCommands(),
  }
}
