import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe, NgIf, DecimalPipe } from '@angular/common'; 
import { MatCardModule } from '@angular/material/card';

import { switchMap, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { PropertyService } from '../../../core/services/property.service';
import { Property } from '../../../core/models/property.model';

@Component({
  selector: 'app-property-details',
  standalone: true,
  templateUrl: './property-details.component.html',
  styleUrls: ['./property-details.component.scss'],
  imports: [
    RouterLink,
    NgIf,
    AsyncPipe,
    DecimalPipe,          
    MatCardModule
  ]
})
export class PropertyDetailsComponent {
  private route = inject(ActivatedRoute);
  private propertyService = inject(PropertyService);

  property$: Observable<Property | undefined> = this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    switchMap(id => this.propertyService.byId(id))
  );
}
