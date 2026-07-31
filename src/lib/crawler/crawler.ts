export type CrawlCommand = {
  url?: string;
  keyword?: string;
  maxPage?: number;
}

export interface Crawler<T> {
  crawl(command: CrawlCommand): Promise<T>;
}