export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#start_reap_loop();
  }

  add<T>(key: string, val: T) {
    const value = {
      createdAt: Date.now(),
      val: val,
    }
    this.#cache.set(key, value);
  }

  get<T>(key: string) {
    if (!this.#cache.get(key))
      return undefined
    return this.#cache.get(key)?.val as T;
  }

  #reap() {
    for (const [key, value] of this.#cache) {
      if (value.createdAt < Date.now() - this.#interval)
        this.#cache.delete(key);
    }
  }

  #start_reap_loop() {
    this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
  }

  stop_reap_loop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}
