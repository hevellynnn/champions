import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpResponse from "../utils/http-helper";

export const getPlayerService = async () => {
  const data = await PlayerRepository.findAllPlayers();
  if (data && data.length > 0) {
    return HttpResponse.ok(data);
  }
  return HttpResponse.noContent();
};

export const getPlayerByIdService = async (id: number) => {
  if (isNaN(id)) {
    return HttpResponse.badRequest('ID deve ser número válido');
  }
  const data = await PlayerRepository.findPlayerById(id);
  if (data) {
    return HttpResponse.ok(data);
  }
  return HttpResponse.noContent();
};

export const createPlayerService = async (player: Omit<PlayerModel, 'id'>) => {
  if (!player.name || !player.club || !player.nationality || !player.position) {
    return HttpResponse.badRequest({ error: 'Campos obrigatórios: name, club, nationality, position' });
  }
  await PlayerRepository.insertPlayer(player);
  return HttpResponse.created({ message: 'Player criado com sucesso' });
};

export const deletePlayerService = async (id: number) => {
  let response = null;
  const isDeleted = await PlayerRepository.deleteOnePlayer(id);

  if (isDeleted) {
    response = await HttpResponse.ok({ message: "deleted" });
  } else {
    response = await HttpResponse.badRequest();
  }

  return response;
};

export const updatePlayerService = async (
  id: number,
  statistics: StatisticsModel
) => {
  const data = await PlayerRepository.findAndModifyPlayer(id, statistics);
  let response = null;

  if (!data) {
    return HttpResponse.badRequest('Player não encontrado');
  }
  return HttpResponse.ok(data);

  return response;
};
