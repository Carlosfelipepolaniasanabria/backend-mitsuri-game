import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { mysqlRepository } from "../repositories/mysql.repository.js";

/*
  SOLID - Responsabilidad Única:
  Este servicio solo maneja la lógica de autenticación.
  No sabe cómo Express recibe datos ni cómo MySQL guarda internamente.
*/

class AuthService {
  async register({ username, password }) {
    if (!username || !password) {
      const error = new Error("Usuario y contraseña son obligatorios");
      error.statusCode = 400;
      throw error;
    }

    if (password.length < 4) {
      const error = new Error("La contraseña debe tener mínimo 4 caracteres");
      error.statusCode = 400;
      throw error;
    }

    const existingUser = await mysqlRepository.findUserByUsername(username);

    if (existingUser) {
      const error = new Error("El usuario ya existe");
      error.statusCode = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: uuidv4(),
      username: username.trim(),
      password: hashedPassword
    };

    const savedUser = await mysqlRepository.saveUser(newUser);

    return savedUser;
  }

  async login({ username, password }) {
    if (!username || !password) {
      const error = new Error("Usuario y contraseña son obligatorios");
      error.statusCode = 400;
      throw error;
    }

    const user = await mysqlRepository.findUserByUsername(username);

    if (!user) {
      const error = new Error("Credenciales inválidas");
      error.statusCode = 401;
      throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      const error = new Error("Credenciales inválidas");
      error.statusCode = 401;
      throw error;
    }

    return {
      token: `dummy-token-${user.id}`,
      user: {
        id: user.id,
        username: user.username
      }
    };
  }
}

export const authService = new AuthService();