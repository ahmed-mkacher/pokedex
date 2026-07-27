import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache = new Cache(60000 * 5);

  constructor() {}

  public static getBaseURL(): string {
    return this.baseURL;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (pageURL === undefined)
      throw new Error("Please provide a valid URL.");

    try {
      if (this.#cache.get(pageURL))
        return this.#cache.get(pageURL)?.val;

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
      if (this.#cache.get(url))
        return this.#cache.get(url)?.val;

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
}

export type ShallowLocations = {
  count: number;
  next: string;
  previous: string;
  results: Location[];
};

export type Location = {
  name: string;
  url: string;
};
