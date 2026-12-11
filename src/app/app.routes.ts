import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { TrashMap } from './pages/map/map';
import { PoubellesComponent } from './pages/poubelles/poubelles';
import { AlertsComponent } from './pages/alerts/alerts';
import { HistoriqueComponent  } from './pages/historique/historique';
import { LoginComponent } from './pages/login/login';
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: Dashboard },
  { path: 'map', component: TrashMap },
  { path: 'poubelles', component: PoubellesComponent },
  { path: 'alerts', component: AlertsComponent },
  { path: 'historique', component: HistoriqueComponent },
  { path: '**', redirectTo: '' }
];
