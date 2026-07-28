import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor(cache_interval: number) {
    this.#cache = new Cache(cache_interval);
  }

  public static getBaseURL(): string {
    return this.baseURL;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (pageURL === undefined)
      throw new Error("Please provide a valid URL.");

    try {
      const entry = this.#cache.get<ShallowLocations>(pageURL);
      if (entry)
        return entry;

      const resp = await fetch(pageURL);

      if (!resp.ok)
        throw new Error(`${resp.status}: ${resp.statusText}`);

      const locations: ShallowLocations = await resp.json();
      this.#cache.add(pageURL, locations);

      return locations;
    } catch (err) {
      throw new Error(`Error fetching locations: ${(err as Error).message}`)
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    try {
      const entry = this.#cache.get<Location>(url);
      if (entry)
        return entry;

      const resp = await fetch(url);

      if (!resp.ok)
        throw new Error(`${resp.status}: ${resp.statusText}`);

      const location: Location = await resp.json();
      this.#cache.add(url, location);

      return location;
    } catch (err) {
      throw new Error(`Error fetching location detailS: ${(err as Error).message}`)
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    try {
      const entry = this.#cache.get<Pokemon>(url);
      if (entry)
        return entry;

      const resp = await fetch(url);

      if (!resp.ok)
        throw new Error(`${resp.status}: ${resp.statusText}`);

      const pokemon: Pokemon = await resp.json();
      this.#cache.add(url, pokemon);

      return pokemon;
    } catch (err) {
      throw new Error(`Error fetching location detailS: ${(err as Error).message}`)
    }
  }
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  encounter_method_rates: {
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: {
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
  game_index: number;
  id: number;
  location: {
    name: string;
    url: string;
  };
  name: string;
  names: {
    language: {
      name: string;
      url: string;
    };
    name: string;
  }[];
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
    version_details: {
      encounter_details: {
        chance: number;
        condition_values: any[];
        max_level: number;
        method: {
          name: string;
          url: string;
        };
        min_level: number;
      }[];
      max_chance: number;
      version: {
        name: string;
        url: string;
      };
    }[];
  }[];
};

export type Pokemon = {
  id: number
  name: string
  base_experience: number
}
