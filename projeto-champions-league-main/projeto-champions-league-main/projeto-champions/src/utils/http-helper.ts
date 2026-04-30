import { HttpResponse } from "../models/http-response-model";

export const ok = async (data: any): Promise<HttpResponse> => {
  return {
    statusCode: 200,
    body: data,
  };
};

export const created = async (body?: any): Promise<HttpResponse> => {
  return {
    statusCode: 201,
    body: body || { message: "Criado com sucesso" },
  };
};

export const noContent = async (): Promise<HttpResponse> => {
  return {
    statusCode: 204,
    body: null,
  };
};

export const badRequest = async (body?: any): Promise<HttpResponse> => {
  return {
    statusCode: 400,
    body: body || { error: 'Bad Request' },
  };
};

export const notFound = async (body?: any): Promise<HttpResponse> => {
  return {
    statusCode: 404,
    body: body || { error: 'Não encontrado' },
  };
};

export const internalError = async (body?: any): Promise<HttpResponse> => {
  return {
    statusCode: 500,
    body: body || { error: 'Erro interno do servidor' },
  };
};
