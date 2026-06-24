import { pool } from "../config/database.js";

/*
  SOLID - Responsabilidad Única:
  Este repositorio solo se comunica con MySQL.
  Los services deciden la lógica de negocio.
*/

class MysqlRepository {
  async findUserByUsername(username) {
    const [rows] = await pool.query(
      `
      SELECT id, username, password, created_at
      FROM users
      WHERE username = ?
      LIMIT 1
      `,
      [username]
    );

    return rows[0] || null;
  }

  async saveUser(user) {
    await pool.query(
      `
      INSERT INTO users (id, username, password)
      VALUES (?, ?, ?)
      `,
      [user.id, user.username, user.password]
    );

    return {
      id: user.id,
      username: user.username
    };
  }

  async getGames() {
    const [rows] = await pool.query(
      `
      SELECT id, nombre, plataforma, urlImagen, created_at
      FROM games
      ORDER BY created_at DESC
      `
    );

    return rows;
  }

  async saveGame(game) {
    await pool.query(
      `
      INSERT INTO games (id, nombre, plataforma, urlImagen)
      VALUES (?, ?, ?, ?)
      `,
      [game.id, game.nombre, game.plataforma, game.urlImagen]
    );

    return game;
  }
}

export const mysqlRepository = new MysqlRepository();