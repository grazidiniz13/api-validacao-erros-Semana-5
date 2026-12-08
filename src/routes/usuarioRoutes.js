import { Router } from "express";
import { criarUsuarioSchema } from "../schemas/usuarioSchema.js";
import { UserAlreadyExistsError } from "../errors/AppError.js";

const router = Router();
const usuariosEmMemoria = [];

router.post("/", (req, res, next) => {
  try {
    const dadosValidados = criarUsuarioSchema.parse(req.body);

    const emailJaCadastrado = usuariosEmMemoria.some(
      (usuario) => usuario.email === dadosValidados.email
    );
    if (emailJaCadastrado) {
      throw new UserAlreadyExistsError();
    }

    const novoUsuario = {
      id: usuariosEmMemoria.length + 1,
      ...dadosValidados
    };
    usuariosEmMemoria.push(novoUsuario);

    return res.status(201).json(novoUsuario);
  } catch (err) {
    return next(err);
  }
});

export default router;