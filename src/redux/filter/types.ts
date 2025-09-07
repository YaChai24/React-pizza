export enum SortPopup  {
  RATING_DESC = 'rating',
  RATING_ASC= '-rating',
  TITLE_DESC = 'title',
  TITLE_ASC = '-title',
  PRICE_DESC = 'price',
  PRICE_ASC= '-price',
}

export type Sort = {
  name: string;
  sort: SortPopup;
  order: string; 
}

export interface FilterSliceState {
  searchInput: string;
  categoriesId: number;
  currentPage: number;
  sortType: Sort;
}