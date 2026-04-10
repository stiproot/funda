
function indexOfUniqueValue(arr: number[]) : number {

  const unique = new Map<number, number>();
  const notUnique = new Set<number>();

  let i = 0;

  for (const v of arr) {
    if (unique.has(v)) {
      unique.delete(v);
      notUnique.add(v);
    }
    else if (notUnique.has(v)) {
      continue;
    }
    else {
      unique.set(v, i);
    }

    i++;
  }

  return unique.entries().next().value?.[1] ?? -1;
}
