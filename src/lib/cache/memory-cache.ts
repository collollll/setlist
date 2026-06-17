export class MemoryCache<T> {
  private store = new Map<string, T>();

  has(key: string): boolean {
    return this.store.has(key);
  }

  get(key: string): T | undefined {
    return this.store.get(key);
  }

  set(key: string, value: T): void {
    this.store.set(key, value);
  }

  clear(): void {
    this.store.clear();
  }
}
