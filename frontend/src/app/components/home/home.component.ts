import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  lowStockCount = 0;
  totalInventory = 0;

  constructor(
    private inventoryService: InventoryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.inventoryService.getLowStockItems().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.lowStockCount = response.data.length;
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('Error loading low stock items:', error);
      }
    });

    this.inventoryService.getAllInventory().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.totalInventory = response.data.length;
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('Error loading inventory:', error);
      }
    });
  }
}
