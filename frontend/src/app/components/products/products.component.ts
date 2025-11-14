import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  productForm: FormGroup;
  isFormVisible = false;
  isEditing = false;
  editingId: number | null = null;
  searchTerm = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private cdr: ChangeDetectorRef
  ) {
    this.productForm = this.fb.group({
      sku: ['', Validators.required],
      name: ['', Validators.required],
      description: [''],
      unitPrice: ['', [Validators.required, Validators.min(0)]],
      unitOfMeasure: [''],
      reorderLevel: [0, [Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.products = [...response.data];
          this.cdr.detectChanges();
        } else {
          this.products = [];
        }
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.products = [];
      }
    });
  }

  showForm(): void {
    this.isFormVisible = true;
    this.isEditing = false;
    this.productForm.reset({ reorderLevel: 0 });
  }

  hideForm(): void {
    this.isFormVisible = false;
    this.isEditing = false;
    this.editingId = null;
    this.productForm.reset();
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      const product: Product = this.productForm.value;

      if (this.isEditing && this.editingId) {
        this.productService.updateProduct(this.editingId, product).subscribe({
          next: (response) => {
            if (response.success) {
              this.loadProducts();
              this.hideForm();
            }
          },
          error: (error) => console.error('Error updating product:', error)
        });
      } else {
        this.productService.createProduct(product).subscribe({
          next: (response) => {
            if (response.success) {
              this.loadProducts();
              this.hideForm();
            }
          },
          error: (error) => console.error('Error creating product:', error)
        });
      }
    }
  }

  editProduct(product: Product): void {
    this.isFormVisible = true;
    this.isEditing = true;
    this.editingId = typeof product.id === 'string' ? parseInt(product.id) : product.id!;
    this.productForm.patchValue(product);
  }

  deleteProduct(id: number | string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      const numericId = typeof id === 'string' ? parseInt(id) : id;
      this.productService.deleteProduct(numericId).subscribe({
        next: (response) => {
          if (response.success) {
            this.loadProducts();
          }
        },
        error: (error) => console.error('Error deleting product:', error)
      });
    }
  }

  get filteredProducts(): Product[] {
    if (!this.searchTerm) {
      return this.products;
    }
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
