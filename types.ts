
export enum InvoiceStatus {
  PENDING = 'جاري التوصيل',
  DELIVERED = 'تم التوصيل',
  COLLECTED = 'تم تحصيل الأموال'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
}

export interface Invoice {
  id: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  products: Product[];
  total: number;
  status: InvoiceStatus;
}
