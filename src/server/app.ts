import Fastify from "fastify";
import { createRankRoutes } from "@/server/route";
import { InMemoryRankRepo } from "@/modules/rank/repo";
import { RankService } from "@/modules/rank/service";

import { RankController } from "./controller";

import { CollectRankJob } from "@/lib/scheduler/job";
import { CollectRankScheduler } from "@/lib/scheduler/scheduler";
export function createApp() {
  const app = Fastify();

  const crawler = new SomeCrawler();

  const rankRepo = new InMemoryRankRepo();
  const rankService = new RankService(crawler, rankRepo);
  const rankController = new RankController(rankService);

  app.register(createRankRoutes, {
    prefix: "/rank",
    rankController,
  });

  const collectRankJob = new CollectRankJob(rankService);
  const collectRankScheduler = new CollectRankScheduler(collectRankJob);

  return {
    app,
    scheduler: collectRankScheduler,
  };
}
