import { inject, Injectable } from '@angular/core';
import { EquipmentRepository } from'../../core/domain/repositories/equipment.repository';

import { Equipment } from '../../core/domain/models/equipments.models';
@Injectable({ providedIn: 'root' })
export class LoadEquipmentListUseCase {
 private readonly repo = inject(EquipmentRepository);
 async execute(): Promise<Equipment[]> {
 return this.repo.findAll();
 }
}
