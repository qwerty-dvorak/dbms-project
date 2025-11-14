import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { Inventory } from '../models/inventory.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private apiUrl = `${environment.apiUrl}/inventory`;

  constructor(private http: HttpClient) {}

  getAllInventory(): Observable<ApiResponse<Inventory[]>> {
    return this.http.get<ApiResponse<Inventory[]>>(this.apiUrl);
  }

  getInventoryByProduct(productId: number): Observable<ApiResponse<Inventory[]>> {
    return this.http.get<ApiResponse<Inventory[]>>(`${this.apiUrl}/product/${productId}`);
  }

  getInventoryByWarehouse(warehouseId: number): Observable<ApiResponse<Inventory[]>> {
    return this.http.get<ApiResponse<Inventory[]>>(`${this.apiUrl}/warehouse/${warehouseId}`);
  }

  getLowStockItems(): Observable<ApiResponse<Inventory[]>> {
    return this.http.get<ApiResponse<Inventory[]>>(`${this.apiUrl}/low-stock`);
  }

  updateInventory(inventory: Inventory): Observable<ApiResponse<Inventory>> {
    return this.http.put<ApiResponse<Inventory>>(this.apiUrl, inventory);
  }
}
