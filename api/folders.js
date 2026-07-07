import express from "express";

import { getFolders, getFolder } from "../db/queries/folders.js";

import { createFile } from "../db/queries/files.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const folders = await getFolders();
    res.send(folders);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const folder = await getFolder(req.params.id);

    if (!folder) {
      return res.status(404).json({
        error: "Folder not found",
      });
    }

    res.send(folder);
  } catch (err) {
    next(err);
  }
});

router.post("/:id/files", async (req, res, next) => {
  try {
    if (!req.body) {
      return res.sendStatus(400);
    }

    const { name, size } = req.body;

    if (!name || size === undefined) {
      return res.sendStatus(400);
    }

    const folder = await getFolder(req.params.id);

    if (!folder) {
      return res.sendStatus(404);
    }

    const file = await createFile({
      name,
      size,
      folder_id: req.params.id,
    });

    res.status(201).send(file);
  } catch (err) {
    next(err);
  }
});

export default router;
