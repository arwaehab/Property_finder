import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchFilterComponent, PropertyFilter } from '../search-filter/search-filter.component';
import { PropertyListComponent } from '../property-list/property-list.component';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [CommonModule, SearchFilterComponent, PropertyListComponent],
  templateUrl: './search-page.component.html'
})
export class SearchPageComponent {
  uiFilters?: PropertyFilter;
  onFiltersChanged(f: PropertyFilter) { this.uiFilters = { ...f }; }
}
