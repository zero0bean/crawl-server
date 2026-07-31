import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { RankController } from "@/server/controller";

type CreateRankRoutesOptions = FastifyPluginOptions & {
  rankController: RankController;
};
export function createRankRoutes(
  app: FastifyInstance,
  options: CreateRankRoutesOptions,
) {
  const { rankController } = options;

  app.post("/collect", rankController.collect.bind(rankController));
  app.get("/latest", rankController.latest.bind(rankController));
}
