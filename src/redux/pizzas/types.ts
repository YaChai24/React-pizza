export type PizzaItem = {
  id: string;
  title: string;
  price: number;
  imageUrl: string;
  sizes: number[];
  types: number[];
}

export enum Status  {
   LOADING = 'loading',
   SUCCESS = 'success',
   ERROR = 'error',
}

export type SearchPizzaParams = {
  currentPage: string,
  category: string,
  sortBy: string,
  order: string,
  search: string
}

export interface PizzasSliceState {
  items: PizzaItem[];
  status: Status;
}