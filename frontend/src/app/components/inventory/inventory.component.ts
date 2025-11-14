import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';
import { Inventory } from '../../models/inventory.model';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="header">
        <h1>Inventory</h1>
        <button (click)="showLowStock()" class="btn-warning">
          {{ showingLowStock ? '📊 Show All Items' : '⚠️ Low Stock Items' }}
        </button>
      </div>
      
      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Product SKU</th>
              <th>Product Name</th>
              <th>Warehouse ID</th>
              <th>Quantity</th>
              <th>Reorder Level</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of displayedItems">
              <td>{{ item.productSku || 'N/A' }}</td>
              <td>{{ item.productName || 'N/A' }}</td>
              <td>{{ item.warehouseId }}</td>
              <td>
                <span [class.low-stock]="isLowStock(item)">
                  {{ item.quantity }}
                </span>
              </td>
              <td>{{ item.reorderLevel || 'N/A' }}</td>
              <td>{{ formatDate(item.lastUpdated) }}</td>
            </tr>
            <tr *ngIf="displayedItems.length === 0">
              <td colspan="6" class="no-data">No inventory items found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 0; }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    h1 { margin: 0; color: #2c3e50; }
    .btn-warning {
      padding: 0.75rem 1.5rem;
      background: #f39c12;
      color: white;
      border: none;
      border-radius: 4px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.3s;
    }
    .btn-warning:hover {
      background: #e67e22;
    }
    .table-card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
    }
    .data-table thead {
      background: #f8f9fa;
    }
    .data-table th {
      padding: 1rem;
      text-align: left;
      font-weight: 600;
      color: #2c3e50;
      border-bottom: 2px solid #dee2e6;
    }
    .data-table tbody tr {
      border-bottom: 1px solid #dee2e6;
    }
    .data-table tbody tr:hover {
      background: #f8f9fa;
    }
    .data-table td {
      padding: 1rem;
      color: #495057;
    }
    .no-data {
      text-align: center;
      color: #999;
      padding: 2rem !important;
    }
    .low-stock {
      color: #e74c3c;
      font-weight: 700;
    }
  `]
})
export class InventoryComponent implements OnInit {
  allInventory: Inventory[] = [];
  displayedItems: Inventory[] = [];
  showingLowStock = false;

  constructor(
    private inventoryService: InventoryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadInventory();
  }

  loadInventory(): void {
    this.inventoryService.getAllInventory().subscribe({
      next: (response) => {
        console.log('Inventory API response:', response);
        if (response.success && response.data) {
          this.allInventory = [...response.data];
          this.displayedItems = [...this.allInventory];
          this.cdr.detectChanges();
          console.log('Inventory loaded:', this.allInventory);
        } else {
          this.allInventory = [];
          this.displayedItems = [];
        }
      },
      error: (error) => {
        console.error('Error loading inventory:', error);
        this.allInventory = [];
        this.displayedItems = [];
      }
    });
  }

  showLowStock(): void {
    if (!this.showingLowStock) {
      this.inventoryService.getLowStockItems().subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.displayedItems = [...response.data];
            this.showingLowStock = true;
            this.cdr.detectChanges();
          }
        },
        error: (error) => {
          console.error('Error loading low stock items:', error);
        }
      });
    } else {
      this.displayedItems = [...this.allInventory];
      this.showingLowStock = false;
      this.cdr.detectChanges();
    }
  }

  isLowStock(item: Inventory): boolean {
    return item.reorderLevel ? item.quantity <= item.reorderLevel : false;
  }

  formatDate(date: string | undefined): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  }
}
