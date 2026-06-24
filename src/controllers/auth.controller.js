import { authService } from "../services/auth.service.js";

class AuthController {
  async register(req, res, next) {
    try {
      const user = await authService.register(req.body);

      res.status(201).json({
        message: "Usuario registrado correctamente",
        user
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const result = await authService.login(req.body);

      res.json({
        message: "Inicio de sesión exitoso",
        ...result
      });
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();