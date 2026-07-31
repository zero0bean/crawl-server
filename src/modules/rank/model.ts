export type PlaceItem = {
  id: string;
  name: string;
  category: string;
  address: string;
};
export type PlaceRankSnapshot = {
  keyword: string;
  items: PlaceItem[];
  crawledAt: Date;
};
