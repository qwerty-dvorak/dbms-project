import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company.model';

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.scss']
})
export class CompaniesComponent implements OnInit {
  companies: Company[] = [];
  companyForm: FormGroup;
  isFormVisible = false;
  isEditing = false;
  editingId: number | null = null;
  searchTerm = '';

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private cdr: ChangeDetectorRef
  ) {
    this.companyForm = this.fb.group({
      name: ['', Validators.required],
      address: ['']
    });
  }

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies(): void {
    this.companyService.getAllCompanies().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.companies = [...response.data];
          this.cdr.detectChanges();
        } else {
          console.warn('No companies data or unsuccessful response');
          this.companies = [];
        }
      },
      error: (error) => {
        console.error('Error loading companies:', error);
      }
    });
  }

  showForm(): void {
    this.isFormVisible = true;
    this.isEditing = false;
    this.companyForm.reset();
  }

  hideForm(): void {
    this.isFormVisible = false;
    this.isEditing = false;
    this.editingId = null;
    this.companyForm.reset();
  }

  onSubmit(): void {
    if (this.companyForm.valid) {
      const company: Company = this.companyForm.value;

      if (this.isEditing && this.editingId) {
        this.companyService.updateCompany(this.editingId, company).subscribe({
          next: (response) => {
            if (response.success) {
              this.loadCompanies();
              this.hideForm();
            }
          },
          error: (error) => console.error('Error updating company:', error)
        });
      } else {
        this.companyService.createCompany(company).subscribe({
          next: (response) => {
            if (response.success) {
              this.loadCompanies();
              this.hideForm();
            }
          },
          error: (error) => console.error('Error creating company:', error)
        });
      }
    }
  }

  editCompany(company: Company): void {
    this.isFormVisible = true;
    this.isEditing = true;
    this.editingId = typeof company.id === 'string' ? parseInt(company.id) : company.id!;
    this.companyForm.patchValue(company);
  }

  deleteCompany(id: number | string): void {
    if (confirm('Are you sure you want to delete this company?')) {
      const numericId = typeof id === 'string' ? parseInt(id) : id;
      this.companyService.deleteCompany(numericId).subscribe({
        next: (response) => {
          if (response.success) {
            this.loadCompanies();
          }
        },
        error: (error) => console.error('Error deleting company:', error)
      });
    }
  }

  get filteredCompanies(): Company[] {
    console.log('filteredCompanies called, companies:', this.companies, 'searchTerm:', this.searchTerm);
    if (!this.searchTerm) {
      return this.companies;
    }
    return this.companies.filter(company =>
      company.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      (company.address && company.address.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
  }
}
