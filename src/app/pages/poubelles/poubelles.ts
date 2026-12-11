
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PoubelleService } from '../../services/poubelle';
import { Poubelle } from '../../models/poubelle';
import { Location } from '@angular/common';
@Component({
  selector: 'app-poubelles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poubelles.html',
  styleUrl: './poubelles.css'
})
export class PoubellesComponent implements OnInit {
retour(): void {
  this.location.back();
}

  poubelles: Poubelle[] = [];
  loading = true;
  saving = false;

  errorMessage = '';
  successMessage = '';
  searchText = '';

  today = new Date();
  showAddModal = false;

  nouvellePoubelle = {
    nom: '',
    emplacement: '',
    niveauRemplissage: 0,
    actif: true
  };

  constructor(private poubelleService: PoubelleService, private location: Location) {}

  ngOnInit(): void {
    this.chargerPoubelles();
  }

  chargerPoubelles(): void {
    this.loading = true;
    this.errorMessage = '';

    this.poubelleService.getAll().subscribe({
      next: (data) => {
        this.poubelles = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur API :', error);
        this.errorMessage = 'Impossible de récupérer les poubelles.';
        this.loading = false;
      }
    });
  }

  ouvrirModal(): void {
    this.nouvellePoubelle = {
      nom: '',
      emplacement: '',
      niveauRemplissage: 0,
      actif: true
    };

    this.errorMessage = '';
    this.showAddModal = true;
  }

  fermerModal(): void {
    if (!this.saving) {
      this.showAddModal = false;
    }
  }

  ajouterPoubelle(): void {

    const nom = this.nouvellePoubelle.nom.trim();
    const emplacement = this.nouvellePoubelle.emplacement.trim();
    const niveau = Number(this.nouvellePoubelle.niveauRemplissage);

    if (!nom || !emplacement) {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }

    if (!Number.isInteger(niveau) || niveau < 0 || niveau > 100) {
      this.errorMessage = 'Le niveau doit être compris entre 0 et 100.';
      return;
    }

    const donnees = {
      nom,
      emplacement,
      niveauRemplissage: niveau,
      actif: this.nouvellePoubelle.actif
    };

    this.saving = true;
    this.errorMessage = '';

    this.poubelleService.create(donnees).subscribe({
      next: (response) => {
        console.log('Poubelle ajoutée :', response);

        this.saving = false;
        this.showAddModal = false;

        this.chargerPoubelles();

        this.successMessage = 'Poubelle ajoutée avec succès !';

        setTimeout(() => {
          this.successMessage = '';
        }, 4000);
      },
      error: (error) => {
        console.error('Erreur ajout poubelle :', error);

        this.saving = false;
        this.errorMessage =
          error.error?.message || 'Erreur lors de l’ajout de la poubelle.';
      }
    });
  }

  get filteredPoubelles(): Poubelle[] {
    const search = this.searchText.toLowerCase().trim();

    return this.poubelles.filter(p =>
      p.nom.toLowerCase().includes(search) ||
      p.emplacement.toLowerCase().includes(search)
    );
  }

  get normales(): number {
    return this.poubelles.filter(
      p => p.niveauRemplissage < 80
    ).length;
  }

  get presquePleines(): number {
    return this.poubelles.filter(
      p => p.niveauRemplissage >= 80 &&
           p.niveauRemplissage < 100
    ).length;
  }

  get pleines(): number {
    return this.poubelles.filter(
      p => p.niveauRemplissage >= 100
    ).length;
  }

  getFillColor(level: number): string {
    if (level >= 100) return 'full';
    if (level >= 80) return 'warning';
    return 'normal';
  }

  getStatus(level: number): string {
    if (level >= 100) return 'Pleine';
    if (level >= 80) return 'Presque pleine';
    return 'Normale';
  }

  getStatusClass(level: number): string {
    if (level >= 100) return 'status-full';
    if (level >= 80) return 'status-warning';
    return 'status-normal';
  }
}
