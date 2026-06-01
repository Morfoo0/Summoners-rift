let championMap: Map<number, string> | null = null;
let version = "";

interface ChampionData {
  data: Record<string, { key: string; name: string }>;
}

export async function getChampionNameById(id: number): Promise<string> {
  await ensureLoaded();
  return championMap!.get(id) ?? `Campeon ${id}`;
}

export async function getChampionIconUrl(id: number): Promise<string> {
  await ensureLoaded();
  const name = championMap!.get(id);
  if (!name) return "";
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/champion/${name}.png`;
}

export async function getProfileIconUrl(iconId: number): Promise<string> {
  if (!version) await loadVersion();
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/profileicon/${iconId}.png`;
}

async function ensureLoaded() {
  if (championMap) return;
  await loadVersion();
  await loadChampions();
}

async function loadVersion() {
  const res = await fetch("https://ddragon.leagueoflegends.com/api/versions.json");
  const versions: string[] = await res.json();
  version = versions[0];
}

async function loadChampions() {
  const res = await fetch(
    `https://ddragon.leagueoflegends.com/cdn/${version}/data/en_US/champion.json`
  );
  const data: ChampionData = await res.json();
  championMap = new Map();
  for (const champ of Object.values(data.data)) {
    championMap.set(Number(champ.key), champ.name);
  }
}
