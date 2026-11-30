// src/server.ts

import { app } from "./app";
// import { config } from './lib/config'; //skip
import { logger } from "./lib/logger"; // skip

const PORT = 8000; // config.PORT;

app.listen(PORT, () => {
  logger.info({
    event: "server:started",
    port: PORT,
    environment: "development", // config.NODE_ENV,
  });
});
