import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';
import { MatPaginatorModule } from '@angular/material/paginator';
import { PropertyService } from '../../../core/services/property.service';

export interface PropertyFilter {
  location?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  type?: 'apartment' | 'villa' | 'studio' | 'chalet' | 'penthouse' | '';
}

@Component({
  selector: 'app-search-filter',
  standalone: true,
  imports: [
    ReactiveFormsModule, CommonModule,
    MatToolbarModule, MatIconModule, MatButtonModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatChipsModule, MatListModule, MatPaginatorModule
  ],
  templateUrl: './search-filter.component.html',
  styleUrls: ['./search-filter.component.scss']
})
export class SearchFilterComponent {
  @Output() filtersChanged = new EventEmitter<PropertyFilter>();

  locations: string[] = [];
  types: PropertyFilter['type'][] = ['apartment', 'villa', 'studio', 'chalet', 'penthouse'];
  showAdvanced = false;

  form: FormGroup = this.fb.group({
    location: [''],
    minPrice: [null],
    maxPrice: [null],
    type: ['']
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private propertySvc: PropertyService
  ) {
    this.propertySvc.getAll().subscribe(list => {
      const set = new Set(list.map(p => (p.location ?? '').trim()).filter(Boolean));
      this.locations = Array.from(set).sort((a, b) => a.localeCompare(b));
    });

    this.route.queryParams.subscribe(qp => {
      this.form.patchValue({
        location: qp['location'] ?? '',
        minPrice: qp['minPrice'] ? +qp['minPrice'] : null,
        maxPrice: qp['maxPrice'] ? +qp['maxPrice'] : null,
        type: qp['type'] ?? ''
      }, { emitEvent: false });
    });
  }

  toggleAdvanced() { this.showAdvanced = !this.showAdvanced; }

  apply(): void {
    const qp = this.clean(this.form.value);
    this.router.navigate(['/search'], { queryParams: qp });
    this.filtersChanged.emit(qp);
  }

  reset(): void {
    this.form.reset({ location: '', minPrice: null, maxPrice: null, type: '' });
    this.router.navigate(['/search'], { queryParams: {} });
    this.filtersChanged.emit(this.form.value);
  }

  private clean(obj: any) {
    const o: any = { ...obj };
    Object.keys(o).forEach(k => (o[k] == null || o[k] === '') && delete o[k]);
    return o;
  }
}
