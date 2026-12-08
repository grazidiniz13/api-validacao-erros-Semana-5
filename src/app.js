import express from "express";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import { globalErrorHandler, notFoundHandler } from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());

app.use("/usuarios", usuarioRoutes);

app.get("/teste-erro-500", () => {
  throw new Error("Falha simulada no banco de dados ou serviço interno");
});

app.use(notFoundHandler);
app.use(globalErrorHandler);

export default app;