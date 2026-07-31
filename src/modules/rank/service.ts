import { PlaceItem, PlaceRankSnapshot } from "@/modules/rank/model";
import { Crawler } from "@/lib/crawler/crawler";
import { RankRepo } from "@/modules/rank/repo";

export class RankService {
  constructor(
    private readonly crawler: Crawler<PlaceItem[]>,
    private readonly rankRepo: RankRepo,
  ) {}

  async collect(keyword: string): Promise<PlaceRankSnapshot> {
    const items = await this.crawler.crawl({ keyword });

    const placeRankSnapshot: PlaceRankSnapshot = {
      keyword,
      items: items,
      crawledAt: new Date(),
    };

    await this.rankRepo.saveSnapshot(placeRankSnapshot);
    return placeRankSnapshot;
  }

  async latestSnapshot(keyword: string): Promise<PlaceRankSnapshot> {
    const snapshot = await this.rankRepo.findLatestSnapshot(keyword);
    if (snapshot) return snapshot;

    const newSnapshot = await this.collect(keyword);
    return newSnapshot; //
    // refreshed: true 가 없어서 아쉬운데
    // 계약 깨지면 코드가 더 더러워질것같음. 어떻게 넣어야할지 모르겠음 (고민필요)
  }
}
