import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { Company } from '../models/company.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private apiUrl = `${environment.apiUrl}/companies`;

  constructor(private http: HttpClient) {}

  // Helper to wrap data in the ApiResponse format
  private wrapResponse<T>(data: T, success: boolean = true): Observable<ApiResponse<T>> {
    return of({
      success: success,
      message: success ? "Operation successful" : "Operation failed",
      data: data
    });
  }

  private companies: Company[] = [
    { id: "1", name: "Acme Corporation", address: "123 Business St, New York, NY 10001", createdAt: "2025-11-11T09:03:59.000Z" },
    { id: "2", name: "TechStart Inc", address: "456 Innovation Ave, San Francisco, CA 94105", createdAt: "2025-11-11T09:03:59.000Z" },
    { id: "3", name: "Global Traders", address: "789 Commerce Blvd, Chicago, IL 60601", createdAt: "2025-11-11T09:03:59.000Z" }
  ];



  getAllCompanies(): Observable<ApiResponse<Company[]>> {
    return this.http.get<ApiResponse<Company[]>>(this.apiUrl);
      // return this.wrapResponse([...this.companies]);

  }

  getCompanyById(id: number): Observable<ApiResponse<Company>> {
    return this.http.get<ApiResponse<Company>>(`${this.apiUrl}/${id}`);
  }

  createCompany(company: Company): Observable<ApiResponse<Company>> {
    return this.http.post<ApiResponse<Company>>(this.apiUrl, company);
  }

  updateCompany(id: number, company: Company): Observable<ApiResponse<Company>> {
    return this.http.put<ApiResponse<Company>>(`${this.apiUrl}/${id}`, company);
  }

  deleteCompany(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/${id}`);
  }

  searchCompanies(name: string): Observable<ApiResponse<Company[]>> {
    return this.http.get<ApiResponse<Company[]>>(`${this.apiUrl}/search`, {
      params: { name }
    });
  }
}
