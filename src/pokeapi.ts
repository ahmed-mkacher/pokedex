export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() { }

  public static getBaseURL(): string {
    return this.baseURL;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    if (pageURL === undefined)
      throw new Error("Please provide a valid URL.");

    const resp = await fetch(pageURL);
    const data = await resp.json();
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const resp = await fetch(`${PokeAPI.baseURL}/location-area/${locationName}`);
    const data = await resp.json();
    return data;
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
