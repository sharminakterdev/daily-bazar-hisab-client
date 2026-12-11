export interface Expense {
  _id: string;
  productName: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  totalPrice: number;
  marketName: string;
  date: string;
  createdAt?: string;
}