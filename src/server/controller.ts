import { FastifyRequest, FastifyReply } from "fastify";
import { RankService } from "@/modules/rank/service";

export class RankController {
  constructor(private readonly rankService: RankService) {}

  async collect(
    req: FastifyRequest<{ Body: { keyword: string } }>,
    reply: FastifyReply,
  ) {
    const keyword = req.body?.keyword ?? "";

    // 아래 코드 문제가 됨. globalErrorHandler로 처리할 수 있게
    // 공통에러 app-error.ts 만들고, 아래 코드에서는 throw new BadRequest | DomainError -KeywordLengthError?
    if (keyword.length === 0) {
      return reply
        .status(400)
        .send({ error: "keyword must be longer than 1 chracters" });
    }

    const snapshot = await this.rankService.collect(keyword);

    return reply.status(201).send({ snapshot });
  }

  async latest(
    req: FastifyRequest<{ Querystring: { keyword: string } }>,
    reply: FastifyReply,
  ) {
    const keyword = req.query?.keyword ?? "";

    if (keyword.length === 0) {
      return reply
        .status(400)
        .send({ error: "keyword must be longer than 1 chracters" });
    }

    const snapshot = await this.rankService.latestSnapshot(keyword);

    return reply.status(200).send({ snapshot });
  }
}
