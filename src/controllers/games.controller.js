import { gamesService } from "../services/games.service.js";

class GamesController {
  async getGames(req, res, next) {
    try {
      const games = await gamesService.getGames();
      res.json(games);
    } catch (error) {
      next(error);
    }
  }

  async createGame(req, res, next) {
    try {
      const game = await gamesService.createGame(req.body);

      res.status(201).json({
        message: "Videojuego creado correctamente",
        game
      });
    } catch (error) {
      next(error);
    }
  }
}

export const gamesController = new GamesController();