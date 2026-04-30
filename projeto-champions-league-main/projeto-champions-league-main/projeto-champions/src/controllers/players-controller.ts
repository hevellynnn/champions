import { Request, Response } from "express";
import * as service from "../services/players-service";
import { StatisticsModel } from "../models/statistics-model";

export const getPlayer = async (req: Request, res: Response) => {
  try {
    const httpResponse = await service.getPlayerService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getPlayerById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const httpResponse = await service.getPlayerByIdService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const postPlayer = async (req: Request, res: Response) => {
  try {
    const httpResponse = await service.createPlayerService(req.body);
    res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const deletePlayer = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const httpResponse = await service.deletePlayerService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updatePlayer = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const bodyValue: StatisticsModel = req.body;
    const httpResponse = await service.updatePlayerService(id, bodyValue);
    res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
};
