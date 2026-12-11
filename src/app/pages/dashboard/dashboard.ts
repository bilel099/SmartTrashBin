
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

interface TrashBin {
  id: number;
  name: string;
  location: string;
  fillLevel: number;
  status: 'Normal' | 'Presque pleine' | 'Pleine';
  lastUpdate: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  searchText = '';
  selectedFilter = 'Toutes';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  bins: TrashBin[] = [
    { id: 1, name: 'Smart Bin 001', location: 'Centre-ville', fillLevel: 35, status: 'Normal', lastUpdate: 'Il y a 2 min' },
    { id: 2, name: 'Smart Bin 002', location: 'Université', fillLevel: 87, status: 'Presque pleine', lastUpdate: 'Il y a 1 min' },
    { id: 3, name: 'Smart Bin 003', location: 'Zone industrielle', fillLevel: 100, status: 'Pleine', lastUpdate: 'Il y a 5 min' },
    { id: 4, name: 'Smart Bin 004', location: 'Parc municipal', fillLevel: 52, status: 'Normal', lastUpdate: 'Il y a 3 min' },
    { id: 5, name: 'Smart Bin 005', location: 'Avenue principale', fillLevel: 76, status: 'Presque pleine', lastUpdate: 'Il y a 1 min' },
    { id: 6, name: 'Smart Bin 006', location: 'Centre commercial', fillLevel: 24, status: 'Normal', lastUpdate: 'Il y a 4 min' }
  ];

  get totalBins(): number {
    return this.bins.length;
  }

  get fullBins(): number {
    return this.bins.filter(bin => bin.fillLevel >= 100).length;
  }

  get warningBins(): number {
    return this.bins.filter(bin => bin.fillLevel >= 80 && bin.fillLevel < 100).length;
  }

  get averageFill(): number {
    if (!this.bins.length) return 0;
    return Math.round(this.bins.reduce((sum, bin) => sum + bin.fillLevel, 0) / this.bins.length);
  }

  get filteredBins(): TrashBin[] {
    return this.bins.filter(bin => {
      const matchesSearch =
        bin.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        bin.location.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesFilter =
        this.selectedFilter === 'Toutes' ||
        (this.selectedFilter === 'Normales' && bin.status === 'Normal') ||
        (this.selectedFilter === 'Alertes' && bin.fillLevel >= 80);

      return matchesSearch && matchesFilter;
    });
  }

  get alerts(): TrashBin[] {
    return this.bins.filter(bin => bin.fillLevel >= 80);
  }

  getFillColor(level: number): string {
    if (level >= 100) return 'full';
    if (level >= 80) return 'warning';
    return 'normal';
  }

  getStatusIcon(status: string): string {
    if (status === 'Pleine') return '●';
    if (status === 'Presque pleine') return '●';
    return '●';
  }
}
