import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { Party } from '../models/party.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PartyService {
  private apiUrl = `${environment.apiUrl}/parties`;

  constructor(private http: HttpClient) {}

  getAllParties(): Observable<ApiResponse<Party[]>> {
    return this.http.get<ApiResponse<Party[]>>(this.apiUrl);
  }

  getPartyById(id: number): Observable<ApiResponse<Party>> {
    return this.http.get<ApiResponse<Party>>(`${this.apiUrl}/${id}`);
  }

  createParty(party: Party): Observable<ApiResponse<Party>> {
    return this.http.post<ApiResponse<Party>>(this.apiUrl, party);
  }

  updateParty(id: number, party: Party): Observable<ApiResponse<Party>> {
    return this.http.put<ApiResponse<Party>>(`${this.apiUrl}/${id}`, party);
  }

  deleteParty(id: number): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/${id}`);
  }

  searchParties(name: string): Observable<ApiResponse<Party[]>> {
    return this.http.get<ApiResponse<Party[]>>(`${this.apiUrl}/search`, {
      params: { name }
    });
  }

  getPartiesByType(type: string): Observable<ApiResponse<Party[]>> {
    return this.http.get<ApiResponse<Party[]>>(`${this.apiUrl}/type/${type}`);
  }
}
