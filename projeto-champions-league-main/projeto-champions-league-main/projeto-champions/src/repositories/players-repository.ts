import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
import fs from "fs/promises";
import path from "path";

const playersFile = path.join(__dirname, "../../data/players.json");

let playersCache: PlayerModel[] = [];

const loadPlayers = async (): Promise<PlayerModel[]> => {
  try {
    const data = await fs.readFile(playersFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const savePlayers = async (players: PlayerModel[]) => {
  await fs.writeFile(playersFile, JSON.stringify(players, null, 2));
};

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  playersCache = await loadPlayers();
  return playersCache;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | null> => {
  await findAllPlayers(); // sync cache
  return playersCache.find(p => p.id === id) || null;
};

export const insertPlayer = async (player: Omit<PlayerModel, 'id'> & {id?: number}): Promise<PlayerModel> => {
  await findAllPlayers();
  const newId = player.id || Math.max(...playersCache.map(p => p.id), 0) + 1;
  const newPlayer: PlayerModel = { ...player, id: newId } as PlayerModel;
  playersCache.push(newPlayer);
  await savePlayers(playersCache);
  return newPlayer;
};

export const deleteOnePlayer = async (id: number): Promise<boolean> => {
  await findAllPlayers();
  const index = playersCache.findIndex(p => p.id === id);
  if (index === -1) return false;
  playersCache.splice(index, 1);
  await savePlayers(playersCache);
  return true;
};

export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel): Promise<PlayerModel | null> => {
  await findAllPlayers();
  const index = playersCache.findIndex(p => p.id === id);
  if (index === -1) return null;
  playersCache[index].statistics = statistics;
  await savePlayers(playersCache);
  return playersCache[index];
};
