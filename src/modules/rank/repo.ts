import { PlaceItem, PlaceRankSnapshot } from "@/modules/rank/model";

export interface RankRepo {
  saveSnapshot(snapshot: PlaceRankSnapshot): Promise<void>;
  findLatestSnapshot(keyword: string): Promise<PlaceRankSnapshot | null>;
}

export class InMemoryRankRepo implements RankRepo {
  private readonly db = new Map<string, PlaceRankSnapshot>();
  async saveSnapshot(snapshot: PlaceRankSnapshot): Promise<void> {
    const key = snapshot.keyword;
    this.db.set(key, snapshot);
  }

  async findLatestSnapshot(keyword: string): Promise<PlaceRankSnapshot | null> {
    const key = keyword;
    const snapshot = this.db.get(key);
    if (snapshot) return snapshot;
    return null;
  }
}
