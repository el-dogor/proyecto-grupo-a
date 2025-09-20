import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Equipment } from '../../../../../core/domain/models/equipments.models';
@Component({
  selector: 'app-equipment-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './equipment-table.html',
  styleUrls: []
})
export class EquipmentTable {
 @Input() data: Equipment[] = [];
}