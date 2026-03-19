import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MarketingService {

  private apiUrl = 'http://localhost:3000/marketing';

  constructor(private http: HttpClient) { }

  getMarketingServices(): any {
    return this.http.get(this.apiUrl);
  }
}
