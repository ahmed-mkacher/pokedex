import { State } from "./state.js";

export function startREPL(state: State) {
  const rl = state.interface

  rl.prompt();
  rl.on('line', async (line: string) => {
    const input = cleanInput(line);
    const args = input.slice(1);

    if (input.length === 0) {
      rl.prompt()
      return;
    }

    const user_command = input[0];
    const registry = state.commands;
    const cmd = registry[user_command];

    if (!cmd) {
      console.log(`Unknown command: "${user_command}". Type "help" for a list of commands.`);
      rl.prompt();
      return;
    }

    try {
      await cmd.callback(state, ...args);
    } catch (err) {
      if (err instanceof Error)
        console.log(err.message);
    }

    rl.prompt();
  })
}

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter((word) => word !== "");;
}
