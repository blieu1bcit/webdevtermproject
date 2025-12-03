import { readDb, writeDb } from "../../database/database.js";
import crypto from "node:crypto";

export default {
  async findAll(userId) {
    const db = await readDb();

    return db.tips.map((tip) => {
      const user = db.users.find((u) => u.id === tip.userId);
      return {
        id: tip.id,
        title: tip.title,
        userId: tip.userId,
        username: user?.username || "Unknown",
        profilePicture: user?.profilePicture || "",
      };
    });
  },

  async create({ title, userId }) {
    const db = await readDb();

    const tip = {
      id: crypto.randomUUID(),
      title,
      userId,
    };

    db.tips.push(tip);
    await writeDb(db);

    return tip.id;
  },

  async update({ id, title, userId }) {
    const db = await readDb();

    const tip = db.tips.find((t) => t.id === id);
    if (!tip) return false;

    if (tip.userId !== userId) return false;

    tip.title = title;
    await writeDb(db);
    return true;
  },

  async remove({ id, userId }) {
    const db = await readDb();

    const index = db.tips.findIndex((t) => t.id === id);
    if (index === -1) return false;

    if (db.tips[index].userId !== userId) return false;

    db.tips.splice(index, 1);
    await writeDb(db);
    return true;
  },
};





