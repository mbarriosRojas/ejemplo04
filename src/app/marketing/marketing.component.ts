import { Component, OnInit } from '@angular/core';
import { MarketingService } from './marketing.service';

@Component({
  selector: 'app-marketing',
  template: '<p>Marketing digital</p>'
})
export class MarketingComponent implements OnInit {
  constructor(private marketingService: MarketingService) { }

  ngOnInit(): void {
  }
}
