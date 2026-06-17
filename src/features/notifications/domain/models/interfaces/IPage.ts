export interface IPage<TItem> {
  items: TItem[];
  nextCursor: string | null;
}
