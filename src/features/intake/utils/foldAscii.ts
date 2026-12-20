export function foldForSearch(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

export function hasForbiddenNameChars(value: string): boolean {
  return (
    /[^A-Za-z0-9\s]/.test(value) ||
    value !== value.normalize("NFD").replace(/\p{M}/gu, "")
  );
}

export function filterOptionsByFoldedSearch<T extends { label: string }>(
  options: T[],
  query: string
): T[] {
  if (!query) return options;
  const needle = foldForSearch(query);
  return options.filter((option) =>
    foldForSearch(option.label).includes(needle)
  );
}
