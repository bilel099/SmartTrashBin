
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
interface Alert {
  id: number;
  binName: string;
  location: string;
  type: 'Critique' | 'Avertissement' | 'Information';
  message: string;
  date: string;
  resolved: boolean;
}

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alerts.html',
  styleUrl: './alerts.css'
})
export class AlertsComponent {
constructor(private location: Location) {}
retour(): void {
  this.location.back();
}
  searchText = '';
  selectedFilter = 'Toutes';

  showDetails = false;
  selectedAlert: Alert | null = null;

  alerts: Alert[] = [
    {
      id: 1,
      binName: 'Smart Bin 003',
      location: 'Zone industrielle',
      type: 'Critique',
      message: 'La poubelle a atteint 100% de sa capacité.',
      date: '14/11/2026 09:30',
      resolved: false
    },
    {
      id: 2,
      binName: 'Smart Bin 002',
      location: 'Université',
      type: 'Avertissement',
      message: 'Le niveau de remplissage a dépassé 80%.',
      date: '14/11/2026 09:15',
      resolved: false
    },
    {
      id: 3,
      binName: 'Smart Bin 005',
      location: 'Avenue principale',
      type: 'Avertissement',
      message: 'La poubelle approche de sa capacité maximale.',
      date: '14/11/2026 08:45',
      resolved: false
    },
    {
      id: 4,
      binName: 'Smart Bin 001',
      location: 'Centre-ville',
      type: 'Information',
      message: 'La poubelle fonctionne normalement.',
      date: '14/11/2026 08:20',
      resolved: true
    },
    {
      id: 5,
      binName: 'Smart Bin 006',
      location: 'Centre commercial',
      type: 'Critique',
      message: 'Une anomalie a été détectée au niveau du capteur.',
      date: '13/11/2026 17:30',
      resolved: false
    },
    {
      id: 6,
      binName: 'Smart Bin 004',
      location: 'Parc municipal',
      type: 'Information',
      message: 'Collecte effectuée avec succès.',
      date: '13/11/2026 16:00',
      resolved: true
    }
  ];

  get totalAlerts(): number {
    return this.alerts.length;
  }

  get criticalAlerts(): number {
    return this.alerts.filter(
      alert => alert.type === 'Critique' && !alert.resolved
    ).length;
  }

  get warningAlerts(): number {
    return this.alerts.filter(
      alert => alert.type === 'Avertissement' && !alert.resolved
    ).length;
  }

  get resolvedAlerts(): number {
    return this.alerts.filter(alert => alert.resolved).length;
  }

  get pendingAlerts(): number {
    return this.alerts.filter(alert => !alert.resolved).length;
  }

  get filteredAlerts(): Alert[] {
    return this.alerts.filter(alert => {
      const search = this.searchText.toLowerCase();

      const matchesSearch =
        alert.binName.toLowerCase().includes(search) ||
        alert.location.toLowerCase().includes(search) ||
        alert.message.toLowerCase().includes(search);

      const matchesFilter =
        this.selectedFilter === 'Toutes' ||
        alert.type === this.selectedFilter;

      return matchesSearch && matchesFilter;
    });
  }

  openDetails(alert: Alert): void {
    this.selectedAlert = { ...alert };
    this.showDetails = true;
  }

  closeDetails(): void {
    this.showDetails = false;
    this.selectedAlert = null;
  }

  resolveAlert(id: number): void {
    this.alerts = this.alerts.map(alert =>
      alert.id === id ? { ...alert, resolved: true } : alert
    );

    if (this.selectedAlert?.id === id) {
      this.selectedAlert = { ...this.selectedAlert, resolved: true };
    }
  }

  deleteAlert(id: number): void {
    const confirmed = confirm(
      'Voulez-vous vraiment supprimer cette alerte ?'
    );

    if (confirmed) {
      this.alerts = this.alerts.filter(alert => alert.id !== id);

      if (this.selectedAlert?.id === id) {
        this.closeDetails();
      }
    }
  }

  getAlertIcon(type: string): string {
    switch (type) {
      case 'Critique':
        return 'bi-exclamation-triangle-fill';
      case 'Avertissement':
        return 'bi-exclamation-circle-fill';
      default:
        return 'bi-info-circle-fill';
    }
  }
}
