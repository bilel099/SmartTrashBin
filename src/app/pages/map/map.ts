import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as L from 'leaflet';

interface TrashBin {
  id: number;
  name: string;
  location: string;
  fillLevel: number;
  latitude: number;
  longitude: number;
}

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class TrashMap implements AfterViewInit, OnDestroy {
  private map?: L.Map;
  private markers = new Map<number, L.CircleMarker>();

  bins: TrashBin[] = [
    { id: 1, name: 'Smart Bin 001', location: 'Centre-ville', fillLevel: 35, latitude: 35.8256, longitude: 10.6369 },
    { id: 2, name: 'Smart Bin 002', location: 'Université', fillLevel: 87, latitude: 35.8290, longitude: 10.6400 },
    { id: 3, name: 'Smart Bin 003', location: 'Zone industrielle', fillLevel: 100, latitude: 35.8170, longitude: 10.6500 },
    { id: 4, name: 'Smart Bin 004', location: 'Parc municipal', fillLevel: 52, latitude: 35.8320, longitude: 10.6250 },
    { id: 5, name: 'Smart Bin 005', location: 'Avenue principale', fillLevel: 76, latitude: 35.8200, longitude: 10.6300 },
    { id: 6, name: 'Smart Bin 006', location: 'Centre commercial', fillLevel: 24, latitude: 35.8350, longitude: 10.6450 }
  ];

  get fullBins(): number {
    return this.bins.filter(bin => bin.fillLevel >= 100).length;
  }

  get warningBins(): number {
    return this.bins.filter(bin => bin.fillLevel >= 80 && bin.fillLevel < 100).length;
  }

  getFillColor(level: number): string {
    if (level >= 100) return '#ef4444';
    if (level >= 80) return '#f59e0b';
    return '#16a34a';
  }

  ngAfterViewInit(): void {
    this.map = L.map('trash-map', {
      zoomControl: true
    }).setView([35.8256, 10.6369], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);

    this.bins.forEach(bin => {
      const marker = L.circleMarker([bin.latitude, bin.longitude], {
        radius: 10,
        color: '#ffffff',
        weight: 3,
        fillColor: this.getFillColor(bin.fillLevel),
        fillOpacity: 1
      }).addTo(this.map!);

      marker.bindPopup(`
        <div style="min-width:170px">
          <strong>${bin.name}</strong>
          <p style="margin:6px 0">${bin.location}</p>
          <strong>Remplissage : ${bin.fillLevel}%</strong>
        </div>
      `);

      this.markers.set(bin.id, marker);
    });

    setTimeout(() => this.map?.invalidateSize(), 100);
  }

  focusBin(bin: TrashBin): void {
    this.map?.setView([bin.latitude, bin.longitude], 17);
    this.markers.get(bin.id)?.openPopup();
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }
}
