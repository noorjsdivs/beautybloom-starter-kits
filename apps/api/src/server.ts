import { createApp } from "./app.js";
import { env } from "./env.js";

createApp().listen(env.port, () => {
  console.info(`Beauty Bloom starter API: http://localhost:${env.port}/api`);
});
