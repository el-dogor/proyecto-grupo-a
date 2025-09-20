import { Routes } from '@angular/router';
import { ShellComponent } from './ui/layout/shell/shell';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: 'equipment',
        loadComponent: () =>
          import('./ui/features/equipment/pages/equipment-list/equipment-list.page')
            .then(m => m.EquipmentListPage),
      },
      {
        path: 'maintenance',
        loadComponent: () =>
          import('./ui/features/maintenace/pages/maintenance-list.page')
            .then(m => m.MaintenanceListPage),
      },
      { path: '', pathMatch: 'full', redirectTo: 'equipment' },
      { path: '**', redirectTo: 'equipment' },
    ],
  },
];
