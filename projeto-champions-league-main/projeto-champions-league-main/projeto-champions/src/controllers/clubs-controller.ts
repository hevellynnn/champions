import { Request, Response } from "express";
import * as service from "../services/clubs-service";

export const getClubs = async (req: Request, res: Response) => {
  try {
    const response = await service.getClubsService();
    res.status(response.statusCode).json(response.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getClubById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const response = await service.getClubByIdService(id);
    res.status(response.statusCode).json(response.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const postClub = async (req: Request, res: Response) => {
  try {
    const response = await service.createClubService(req.body);
    res.status(response.statusCode).json(response.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deleteClub = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const response = await service.deleteClubService(id);
    res.status(response.statusCode).json(response.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updateClub = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Nome obrigatório' });
    }
    const response = await service.updateClubService(id, name);
    res.status(response.statusCode).json(response.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
