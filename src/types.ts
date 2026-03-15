export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface OrderData {
  customerName: string;
  phone: string;
  address: string;
  paymentMethod: 'Wave' | 'Orange Money';
  product: Product;
}
