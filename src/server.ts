import "dotenv/config";
import { createApp } from "@/server/app";

const { app, scheduler } = createApp();

app.listen({
  port: Number(process.env.PORT ?? 4002),
});

scheduler.start();
