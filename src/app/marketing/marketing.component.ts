import { Component, OnInit } from '@angular/core';
import { MarketingService } from './marketing.service';
import { MarketingFilterComponent } from './marketing.filter';

@Component({
  selector: 'app-marketing',
  templateUrl: './marketing.component.html',
  styleUrls: ['./marketing.component.css']
})
export class MarketingComponent implements OnInit {
  marketingData: any[];

  constructor(private marketingService: MarketingService) { }

  ngOnInit(): void {
    this.marketingService.getMarketingData().subscribe(data => {
      this.marketingData = data;
    });
  }

  onFilterSubmit(filterData: any): void {
    this.marketingService.getFilteredMarketingData(filterData).subscribe(data => {
      this.marketingData = data;
    });
  }
}
