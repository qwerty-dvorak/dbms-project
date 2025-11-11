export interface Product {
  id?: number;
  sku: string;
  name: string;
  description?: string;
  unitPrice: string;
  unitOfMeasure?: string;
  reorderLevel: number;
}
