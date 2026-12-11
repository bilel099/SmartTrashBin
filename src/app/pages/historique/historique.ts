
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface HistoryRecord {
  id: number;
  binName: string;
  location: string;
  action: 'Collecte' | 'Vidage' | 'Maintenance' | 'Installation' | 'Alerte';
  description: string;
  date: string;
  agent: string;
}

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historique.html',
  styleUrl: './historique.css'
})
export class HistoriqueComponent {

  searchText = '';
  selectedFilter = 'Toutes';
  selectedPeriod = 'Toutes';

  showDetails = false;
  selectedRecord: HistoryRecord | null = null;

  records: HistoryRecord[] = [
    {
      id: 1,
      binName: 'Smart Bin 003',
      location: 'Zone industrielle',
      action: 'Collecte',
      description: 'Collecte des déchets effectuée avec succès.',
      date: '14/11/2026 10:30',
      agent: 'Agent 01'
    },
    {
      id: 2,
      binName: 'Smart Bin 002',
      location: 'Université',
      action: 'Vidage',
      description: 'Poubelle vidée après avoir atteint 87% de remplissage.',
      date: '14/11/2026 09:45',
      agent: 'Agent 02'
    },
    {
      id: 3,
      binName: 'Smart Bin 006',
      location: 'Centre commercial',
      action: 'Maintenance',
      description: 'Vérification du capteur ultrasonique.',
      date: '13/11/2026 16:20',
      agent: 'Technicien 01'
    },
    {
      id: 4,
      binName: 'Smart Bin 005',
      location: 'Avenue principale',
      action: 'Collecte',
      description: 'Collecte des déchets et nettoyage de la poubelle.',
      date: '13/11/2026 14:00',
      agent: 'Agent 01'
    },
    {
      id: 5,
      binName: 'Smart Bin 001',
      location: 'Centre-ville',
      action: 'Installation',
      description: 'Installation et mise en service de la poubelle.',
      date: '12/11/2026 11:15',
      agent: 'Technicien 02'
    },
    {
      id: 6,
      binName: 'Smart Bin 004',
      location: 'Parc municipal',
      action: 'Alerte',
      description: 'Une alerte de remplissage élevé a été enregistrée.',
      date: '12/11/2026 08:30',
      agent: 'Système'
    },
    {
      id: 7,
      binName: 'Smart Bin 003',
      location: 'Zone industrielle',
      action: 'Vidage',
      description: 'Vidage complet de la poubelle.',
      date: '11/11/2026 15:40',
      agent: 'Agent 02'
    }
  ];

  get totalRecords(): number {
    return this.records.length;
  }

  get collectionCount(): number {
    return this.records.filter(r => r.action === 'Collecte').length;
  }

  get maintenanceCount(): number {
    return this.records.filter(r => r.action === 'Maintenance').length;
  }

  get emptyingCount(): number {
    return this.records.filter(r => r.action === 'Vidage').length;
  }

  get filteredRecords(): HistoryRecord[] {
    return this.records.filter(record => {
      const search = this.searchText.toLowerCase();

      const matchesSearch =
        record.binName.toLowerCase().includes(search) ||
        record.location.toLowerCase().includes(search) ||
        record.agent.toLowerCase().includes(search) ||
        record.description.toLowerCase().includes(search);

      const matchesAction =
        this.selectedFilter === 'Toutes' ||
        record.action === this.selectedFilter;

      const matchesPeriod =
        this.selectedPeriod === 'Toutes' ||
        (this.selectedPeriod === 'Aujourd’hui' && record.date.startsWith('14/11/2026')) ||
        (this.selectedPeriod === 'Cette semaine' && record.date.startsWith('14/11/2026'));

      return matchesSearch && matchesAction && matchesPeriod;
    });
  }

  getActionIcon(action: string): string {
    switch (action) {
      case 'Collecte':
        return 'bi-truck';
      case 'Vidage':
        return 'bi-trash3';
      case 'Maintenance':
        return 'bi-tools';
      case 'Installation':
        return 'bi-plus-circle';
      default:
        return 'bi-bell';
    }
  }

  openDetails(record: HistoryRecord): void {
    this.selectedRecord = { ...record };
    this.showDetails = true;
  }

  closeDetails(): void {
    this.showDetails = false;
    this.selectedRecord = null;
  }
}
