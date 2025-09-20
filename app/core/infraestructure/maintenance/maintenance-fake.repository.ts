import { Injectable } from '@angular/core';
import { Maintenance } from '../../domain/models/maintenance.model';
import { MaintenanceRepository } from '../../domain/repositories/maintenance.repository';

const seed: Maintenance[] = [
  new Maintenance(
    "m-1",
    "e-1",
    "Inspection",
    new Date("2024-02-01"),
    "Technician A",
    "Done",
    new Date("2024-02-01"),
    100,
    "Initial inspection"
  ),
  new Maintenance(
    "m-2",
    "e-2",
    "Preventive",
    new Date("2024-03-10"),
    "Technician B",
    "Scheduled",
    undefined,
    200,
    "Preventive maintenance scheduled"
  ),
];

@Injectable({ providedIn: 'root' })
export class MaintenanceFakeRepository implements MaintenanceRepository {
  private readonly data = [...seed];

  async findAll(): Promise<Maintenance[]> {
    await new Promise(r => setTimeout(r, 300));
    return this.data;
  }

  async findById(id: string): Promise<Maintenance | null> {
    await new Promise(r => setTimeout(r, 200));
    return this.data.find(m => m.id === id) ?? null;
  }
}
