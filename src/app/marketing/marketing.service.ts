import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MarketingService {
  private apiUrl = 'https://api.example.com/marketing';

  constructor(private http: HttpClient) { }

  getMarketingData(): any {
    return this.http.get(`${this.apiUrl}/data`);
  }

  getFilteredMarketingData(filterData: any): any {
    return this.http.post(`${this.apiUrl}/filtered-data`, filterData);
  }
}
