import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PartyService } from '../../services/party.service';
import { Party } from '../../models/party.model';

@Component({
  selector: 'app-parties',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <h1>Parties (Customers & Suppliers)</h1>
      <div class="table-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let party of parties">
              <td>{{ party.id }}</td>
              <td>{{ party.name }}</td>
              <td>{{ party.email }}</td>
              <td>{{ party.phone || 'N/A' }}</td>
              <td><span class="badge">{{ party.partyType }}</span></td>
            </tr>
            <tr *ngIf="parties.length === 0">
              <td colspan="5" class="no-data">No parties found</td>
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
    .badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      background: #667eea;
      color: white;
      font-size: 0.875rem;
      text-transform: uppercase;
    }
  `]
})
export class PartiesComponent implements OnInit {
  parties: Party[] = [];

  constructor(
    private partyService: PartyService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.partyService.getAllParties().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.parties = [...response.data];
          this.cdr.detectChanges();
        } else {
          this.parties = [];
        }
      },
      error: (error) => {
        console.error('Error loading parties:', error);
        this.parties = [];
      }
    });
  }
}
