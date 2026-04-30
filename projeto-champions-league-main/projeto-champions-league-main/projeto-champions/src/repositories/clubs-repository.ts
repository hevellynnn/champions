import { ClubModel } from "../models/club-model";
import fs from "fs/promises";
import path from "path";

const clubsFile = path.join(__dirname, "../../data/clubs.json");

let clubsCache: ClubModel[] = [];

const loadClubs = async (): Promise<ClubModel[]> => {
  try {
    const data = await fs.readFile(clubsFile, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const saveClubs = async (clubs: ClubModel[]) => {
  await fs.writeFile(clubsFile, JSON.stringify(clubs, null, 2));
};

export const findAllClubs = async (): Promise<ClubModel[]> => {
  clubsCache = await loadClubs();
  return clubsCache;
};

export const findClubById = async (id: number): Promise<ClubModel | null> => {
  await findAllClubs();
  return clubsCache.find(c => c.id === id) || null;
};

export const insertClub = async (club: Omit<ClubModel, 'id'> & {id?: number}): Promise<ClubModel> => {
  await findAllClubs();
  const newId = club.id || Math.max(...clubsCache.map(c => c.id), 0) + 1;
  const newClub: ClubModel = { ...club, id: newId } as ClubModel;
  clubsCache.push(newClub);
  await saveClubs(clubsCache);
  return newClub;
};

export const deleteOneClub = async (id: number): Promise<boolean> => {
  await findAllClubs();
  const index = clubsCache.findIndex(c => c.id === id);
  if (index === -1) return false;
  clubsCache.splice(index, 1);
  await saveClubs(clubsCache);
  return true;
};

export const findAndModifyClub = async (id: number, name: string): Promise<ClubModel | null> => {
  await findAllClubs();
  const index = clubsCache.findIndex(c => c.id === id);
  if (index === -1) return null;
  clubsCache[index].name = name;
  await saveClubs(clubsCache);
  return clubsCache[index];
};
