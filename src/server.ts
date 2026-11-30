import app from "./app";
import { initDB } from "./config/db";
import env from "./config/env";

const runServer = async () => {
  initDB();

  app.listen(env.port, () => {
    console.log(`App is listening on port ${env.port}`);
  });
};

runServer();
