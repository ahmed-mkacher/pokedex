import { State } from "./state.js";

export function startREPL(state: State) {
  const rl = state.interface

  rl.prompt();
  rl.on('line', async (line: string) => {
    const input = cleanInput(line);

    if (input.length !== 0) {
      const user_command = input[0];
      const registry = state.commands;
      const keys = [];

      for (const command in registry) {
        keys.push(command);
      }

      if (keys.includes(user_command)) {
        try {
          await registry[user_command].callback(state);
        } catch (err) {
          if (err instanceof Error)
            console.log(err.message);
        }
      } else {
        console.log("Unknown command");
      }
    }

    rl.prompt();
  })
}

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter((word) => word !== "");;
}
