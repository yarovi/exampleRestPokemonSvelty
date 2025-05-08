export async function fetchBerries() {
  const res = await fetch('https://pokeapi.co/api/v2/berry/');
  if (!res.ok) {
    throw new Error('Failed to fetch berries');
  }
  return res.json();
}

export async function fetchBerryByName(name: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/berry/${name}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch berry ${name}`);
  }
  return res.json();
}
