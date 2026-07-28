# TS Pokedex

A terminal-based Pokédex built with TypeScript and the [PokéAPI](https://pokeapi.co/). Explore location areas, inspect caught Pokémon, and build your own Pokédex from the command line.

## Requirements

- Node.js 18+
- npm

## Install

```bash
npm install
```

## Run

Development:

```bash
npm run dev
```

Production:

```bash
npm run build
npm start
```

## Commands

Once the app starts, use `help` to list all available commands.

- `help` - Show available commands
- `map` - Display the next 20 location areas
- `mapb` - Display the previous 20 location areas
- `explore <location_name>` - Show Pokémon found in a location
- `catch <pokemon_name>` - Try to catch a Pokémon
- `inspect <pokemon_name>` - View details of a caught Pokémon
- `pokedex` - Show all caught Pokémon
- `exit` - Quit the app

## Notes

- The app keeps a short-lived cache for API requests.
- Caught Pokémon are stored in memory for the current session.