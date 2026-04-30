import * as HttpResponse from "../utils/http-helper";
import * as repository from "../repositories/clubs-repository";
import { ClubModel } from "../models/club-model";

export const getClubsService = async () => {
  const data = await repository.findAllClubs();
  if (data && data.length > 0) {
    return HttpResponse.ok(data);
  }
  return HttpResponse.noContent();
};

export const getClubByIdService = async (id: number) => {
  if (isNaN(id)) {
    return HttpResponse.badRequest('ID inválido');
  }
  const data = await repository.findClubById(id);
  if (data) {
    return HttpResponse.ok(data);
  }
  return HttpResponse.noContent();
};

export const createClubService = async (club: Omit<ClubModel, 'id'>) => {
  if (!club.name) {
    return HttpResponse.badRequest('Nome do clube obrigatório');
  }
  await repository.insertClub(club);
  return HttpResponse.created({ message: 'Clube criado' });
};

export const deleteClubService = async (id: number) => {
  const deleted = await repository.deleteOneClub(id);
  if (deleted) {
    return HttpResponse.ok({ message: 'Clube deletado' });
  }
  return HttpResponse.badRequest('Clube não encontrado');
};

export const updateClubService = async (id: number, name: string) => {
  if (isNaN(id)) {
    return HttpResponse.badRequest('ID inválido');
  }
  const data = await repository.findAndModifyClub(id, name);
  if (!data) {
    return HttpResponse.badRequest('Clube não encontrado');
  }
  return HttpResponse.ok(data);
};
