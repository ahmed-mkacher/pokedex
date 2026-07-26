import { State } from "../state.js";

export function help_command(state: State): void {
  console.log("Welcome to the Pokedex!\nUsage:")
  const commands = state.commands;
  for (const command in commands)
    console.log(`${commands[command].name}: ${commands[command].description}`);
  return;
}
