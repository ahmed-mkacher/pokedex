import { startREPL } from "./repl.js";
import { init_state } from "./state.js";

function main() {
  startREPL(init_state());
}

main();
