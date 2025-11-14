import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WarehouseService } from '../../services/warehouse.service';
import { Warehouse } from '../../models/warehouse.model';

@Component({
  selector: 'app-warehouses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <h1>Warehouses</h1>
      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Location</th>
              <th>Capacity</th>
              <th>Company ID</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let warehouse of warehouses">
              <td>{{ warehouse.id }}</td>
              <td>{{ warehouse.name }}</td>
              <td>{{ warehouse.location || 'N/A' }}</td>
              <td>{{ warehouse.capacity || 'N/A' }}</td>
              <td>{{ warehouse.companyId }}</td>
            </tr>
            <tr *ngIf="warehouses.length === 0">
              <td colspan="5" class="no-data">No warehouses found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 0; }
    h1 { margin: 0 0 2rem; color: #2c3e50; }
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
  `]
})
export class WarehousesComponent implements OnInit {
  warehouses: Warehouse[] = [];

  constructor(
    private warehouseService: WarehouseService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.warehouseService.getAllWarehouses().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.warehouses = [...response.data];
          this.cdr.detectChanges();
        } else {
          this.warehouses = [];
        }
      },
      error: (error) => {
        console.error('Error loading warehouses:', error);
        this.warehouses = [];
      }
    });
  }
}
