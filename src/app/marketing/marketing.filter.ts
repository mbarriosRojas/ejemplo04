import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-marketing-filter',
  templateUrl: './marketing.filter.html',
  styleUrls: ['./marketing.filter.css']
})
export class MarketingFilterComponent implements OnInit {
  filterForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.filterForm = this.formBuilder.group({
      category: ['']
    });
  }

  ngOnInit(): void {
  }

  onFilterSubmit(): void {
    // Lógica para enviar el formulario de filtro al servidor
    console.log(this.filterForm.value);
  }
}
