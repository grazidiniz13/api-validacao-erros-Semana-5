import { ZodError } from "zod";
import { AppError } from "../errors/AppError.js";

export function notFoundHandler(req, res) {
  return res.status(404).json({
    status: 404,
    error: "NOT_FOUND",
    message: `Rota ${req.method} ${req.originalUrl} não encontrada.`,
    details: [],
    timestamp: new Date().toISOString()
  });
}

export function globalErrorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      status: 400,
      error: "INVALID_JSON",
      message: "O corpo da requisição contém um JSON inválido.",
      details: [],
      timestamp: new Date().toISOString()
    });
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      status: 400,
      error: "VALIDATION_ERROR",
      message: "Os dados fornecidos são inválidos.",
      details: err.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message
      })),
      timestamp: new Date().toISOString()
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.statusCode,
      error: err.errorCode,
      message: err.message,
      details: err.details,
      timestamp: new Date().toISOString()
    });
  }

  console.error("[INTERNAL_SERVER_ERROR]", {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
    message: err.message,
    stack: err.stack
  });

  return res.status(500).json({
    status: 500,
    error: "INTERNAL_SERVER_ERROR",
    message: "Erro interno no servidor. Tente novamente mais tarde.",
    details: [],
    timestamp: new Date().toISOString()
  });
}