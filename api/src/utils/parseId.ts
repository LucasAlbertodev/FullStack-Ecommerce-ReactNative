const MAX_INT4 = 2147483647;

// Returns null for anything that cannot be a PostgreSQL integer id.
export function parseId(value: unknown): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= MAX_INT4 ? id : null;
}
