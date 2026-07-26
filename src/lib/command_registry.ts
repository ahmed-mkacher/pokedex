import { exit_command } from "../commands/exit.js";
import { help_command } from "../commands/help.js";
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
    }
  };
}
