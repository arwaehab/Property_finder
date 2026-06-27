import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { PropertyService } from '../../../core/services/property.service';
import { Property } from '../../../core/models/property.model';
import { combineLatest, startWith } from 'rxjs';

type Filters = { location?: string; minPrice?: number|null; maxPrice?: number|null; type?: string; };

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatChipsModule, MatButtonModule],
  templateUrl: './property-list.component.html',
  styleUrls: ['./property-list.component.scss']
})
export class PropertyListComponent implements OnInit, OnChanges {
  @Input() filters?: Filters;

  properties: Property[] = [];
  filtered: Property[] = [];

  private routeParams: any = {};
  private errorIds = new Set<number>();

  constructor(
    private propertyService: PropertyService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const data$ = this.propertyService.getAll();
    const params$ = this.route.queryParams.pipe(startWith({}));
    combineLatest([data$, params$]).subscribe(([data, params]) => {
      this.properties = data;
      this.routeParams = params;
      this.recalc();
    });
  }

  ngOnChanges(_c: SimpleChanges) { this.recalc(); }

  private recalc() {
    const hasInput = !!this.filters && Object.entries(this.filters).some(([_, v]) => v !== null && v !== '');
    const src = hasInput ? this.filters! : this.routeParams;
    this.filtered = this.applyFilters(this.properties, src);
  }

  private applyFilters(list: Property[], params: any): Property[] {
    const loc = (params['location'] ?? '').toString().trim().toLowerCase();
    const min = params['minPrice'] !== undefined && params['minPrice'] !== '' ? +params['minPrice'] : null;
    const max = params['maxPrice'] !== undefined && params['maxPrice'] !== '' ? +params['maxPrice'] : null;
    const typ = (params['type'] ?? '').toString().trim().toLowerCase();

    return list.filter(p => {
      const pLoc  = (p.location ?? '').toString().trim().toLowerCase();
      const pType = (p.type ?? '').toString().trim().toLowerCase();
      const byLoc  = !loc || pLoc === loc;
      const byMin  = min == null || p.price >= min;
      const byMax  = max == null || p.price <= max;
      const byType = !typ || pType === typ;
      return byLoc && byMin && byMax && byType;
    });
  }

  go(id: number) { this.router.navigate(['/property', id]); }
  markError(id: number) { this.errorIds.add(id); }
  hasError(id: number) { return this.errorIds.has(id); }
  trackById(_i: number, p: Property) { return p.id; }
}
