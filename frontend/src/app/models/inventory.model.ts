export interface Inventory {
  productId: number | string;
  warehouseId: number | string;
  quantity: number;
  lastUpdated?: string;
  productName?: string;
  productSku?: string;
  reorderLevel?: number;
  warehouseName?: string;
}
