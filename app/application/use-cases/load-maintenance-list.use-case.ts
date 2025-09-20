import { inject, Injectable } from '@angular/core';
import { MaintenanceRepository } from '../../core/domain/repositories/maintenance.repository';
import { Maintenance } from '../../core/domain/models/maintenance.model';

@Injectable({ providedIn: 'root' })
export class LoadMaintenanceListUseCase {
  private readonly repo = inject(MaintenanceRepository);

  async execute(): Promise<Maintenance[]> {
    return this.repo.findAll();
  }
}
