import { Component, OnInit } from '@angular/core';
import { BlogComponent } from '../blog/blog.component';

@Component({
  selector: 'app-marketing',
  templateUrl: './marketing.component.html',
  styleUrls: ['./marketing.component.css']
})
export class MarketingComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  // Integrar la funcionalidad de publicación de artículos de blog
}
