export interface Menu {
  id: number;
  name: string;
  description: string[];
  verd: number;
  flokkur: string;
  vegetarian: boolean;
  allergens: string[];
}

export interface MenuResponse {
  menu: Menu[];
}
