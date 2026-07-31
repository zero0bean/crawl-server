export interface Parser<T> {
    parseHtml(raw: string): Promise<T>;
}