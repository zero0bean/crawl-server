import { RankService } from "../../modules/rank/service";

export class CollectRankJob {
  constructor(private readonly rankService: RankService) {}

  async run() {
    console.log("collect-rank-job.work.start");
    const keywords = ["강남카페", "강남맛집"];
    for (const keyword of keywords) {
      await this.rankService.collect(keyword);
    }
    console.log("collect-rank-job.work.end");
  }
}
