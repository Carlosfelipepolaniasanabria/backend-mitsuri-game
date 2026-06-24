import { v4 as uuidv4 } from "uuid";
import { mysqlRepository } from "../repositories/mysql.repository.js";

/*
  SOLID - Responsabilidad Única:
  Este servicio solo maneja reglas de negocio de videojuegos.
*/

class GamesService {
  async getGames() {
    return await mysqlRepository.getGames();
  }

  async createGame({ nombre, plataforma, urlImagen }) {
    if (!nombre || !plataforma || !urlImagen) {
      const error = new Error("Nombre, plataforma e imagen son obligatorios");
      error.statusCode = 400;
      throw error;
    }

    const validPlatforms = ["PC", "PlayStation"];

    if (!validPlatforms.includes(plataforma)) {
      const error = new Error("La plataforma debe ser PC o PlayStation");
      error.statusCode = 400;
      throw error;
    }

    const newGame = {
      id: uuidv4(),
      nombre: nombre.trim(),
      plataforma,
      urlImagen: urlImagen.trim()
    };

    return await mysqlRepository.saveGame(newGame);
  }
}

export const gamesService = new GamesService();