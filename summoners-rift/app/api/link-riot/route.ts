import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

const regionalHosts: Record<string, string> = {
  la1: "https://la1.api.riotgames.com",
  la2: "https://la2.api.riotgames.com",
  na1: "https://na1.api.riotgames.com",
  euw1: "https://euw1.api.riotgames.com",
  eun1: "https://eun1.api.riotgames.com",
  br1: "https://br1.api.riotgames.com",
  oc1: "https://oc1.api.riotgames.com",
  tr1: "https://tr1.api.riotgames.com",
  jp1: "https://jp1.api.riotgames.com",
  kr: "https://kr.api.riotgames.com",
};

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const { gameName, tagLine, region: regionCode } = await req.json();
  if (!gameName || !tagLine) {
    return Response.json({ error: "Faltan datos" }, { status: 400 });
  }

  const RIOT_KEY = process.env.RIOT_API_KEY!;
  const region = regionCode ?? "la1";
  const regionalHost = regionalHosts[region] ?? "https://la1.api.riotgames.com";

  // Step 1: Account lookup
  let accountData;
  try {
    const res = await fetch(
      `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
      { headers: { "X-Riot-Token": RIOT_KEY } }
    );

    if (res.status === 401) {
      return Response.json({ error: "Key de Riot expirada. Regenerala en developer.riotgames.com." }, { status: 401 });
    }
    if (res.status === 403 || res.status === 429) {
      return Response.json({ error: "Rate limit de Riot. Espera 2 minutos y vuelve a intentar." }, { status: 429 });
    }
    if (!res.ok) {
      return Response.json({ error: "Invocador no encontrado. Verifica el nombre y tag." }, { status: 404 });
    }

    accountData = await res.json();
  } catch {
    return Response.json({ error: "Error de red al conectar con Riot para buscar la cuenta. Revisa tu conexion." }, { status: 500 });
  }

  // Step 2: Summoner data (optional - defaults if fails)
  let profileIconId = 10;
  let summonerLevel = 50;
  try {
    const res = await fetch(
      `${regionalHost}/lol/summoner/v4/summoners/by-puuid/${accountData.puuid}`,
      { headers: { "X-Riot-Token": RIOT_KEY } }
    );
    if (res.ok) {
      const summoner = await res.json();
      profileIconId = summoner.profileIconId;
      summonerLevel = summoner.summonerLevel;
    }
  } catch {
    // summoner data is optional, use defaults
  }

  // Step 3: Save to DB
  try {
    await db.user.upsert({
      where: { id: session.user.id },
      update: {
        puuid: accountData.puuid,
        gameName: accountData.gameName,
        tagLine: accountData.tagLine,
        profileIconId,
        summonerLevel,
      },
      create: {
        id: session.user.id,
        puuid: accountData.puuid,
        gameName: accountData.gameName,
        tagLine: accountData.tagLine,
        profileIconId,
        summonerLevel,
        role: "PLAYER",
      },
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Error desconocido";
    return Response.json({ error: `Error al guardar: ${msg}` }, { status: 500 });
  }

  return Response.json({ success: true });
}
