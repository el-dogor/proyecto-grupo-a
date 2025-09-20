import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Maintenance } from '../../../../../core/domain/models/maintenance.model';

@Component({
  selector: 'app-maintenance-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './maintenance-table.html',
 
})
export class MaintenanceTable {
  @Input() data: Maintenance[] = [];
}
