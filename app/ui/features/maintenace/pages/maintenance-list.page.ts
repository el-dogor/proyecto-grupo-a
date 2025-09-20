import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { MaintenanceStore } from '../../maintenace/state/maintenance.store';
import { MaintenanceTable } from '../../maintenace/components/maintenace-table/maintenance-table';

@Component({
  selector: 'app-maintenance-list',
  standalone: true,
  imports: [CommonModule, MaintenanceTable],
  templateUrl: './maintenance-list.page.html',
})
export class MaintenanceListPage implements OnInit {
  private readonly store = inject(MaintenanceStore);

  loading = this.store.loading;
  error = this.store.error;
  items = computed(() => this.store.items());

  ngOnInit() {
    this.store.fetchAll();
  }

  reload() {
    this.store.fetchAll();
  }
}
