export interface Product {
  id?: number | string;
  sku: string;
  name: string;
  description?: string;
  unitPrice: string;
  unitOfMeasure?: string;
  reorderLevel: number;
  createdAt?: string;
}
