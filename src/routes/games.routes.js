import { Router } from "express";
import { gamesController } from "../controllers/games.controller.js";

const router = Router();

router.get("/", (req, res, next) => {
  gamesController.getGames(req, res, next);
});

router.post("/", (req, res, next) => {
  gamesController.createGame(req, res, next);
});

export default router;