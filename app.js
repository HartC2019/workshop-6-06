import express from "express";

import foldersRouter from "./api/folders.js";
import filesRouter from "./api/files.js";

const app = express();

app.use(express.json());

app.use("/folders", foldersRouter);
app.use("/files", filesRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.sendStatus(500);
});

export default app;
