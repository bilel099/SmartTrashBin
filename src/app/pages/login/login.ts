
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  message = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.message = '';

    if (!this.email || !this.password) {
      this.message = 'Veuillez remplir tous les champs.';
      return;
    }

    this.loading = true;

    this.authService.login(this.email, this.password).subscribe({
  next: (response) => {
    console.log('Connexion réussie :', response);

    this.loading = false;

    this.router.navigate(['/']).then(success => {
      console.log('Redirection réussie :', success);
    });
  },
  error: (error) => {
    console.error('Erreur de connexion :', error);

    this.loading = false;
    this.message = error.error?.message || 'Erreur de connexion.';
  }
  });
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}
