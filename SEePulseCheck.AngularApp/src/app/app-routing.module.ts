import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginComponent } from './pages/auth/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LandingComponent } from './pages/landing/landing.component';
import { FeedbackListComponent } from './pages/entities/app/feedback-list.component';
import { FeedbackAnalyzerComponent } from './pages/feedback-analyzer/feedback-analyzer.component';

const routes: Routes = [
  // Landing Page
  { path: '', component: LandingComponent },
  
  // Öffentlicher Login-Bereich
  { path: 'auth/login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },

  // Geschützter Bereich mit Entitäten
  { path: 'feedback', component: FeedbackListComponent, canActivate: [AuthGuard], title: 'Feedback' },
  { path: 'feedback-analyzer', component: FeedbackAnalyzerComponent, canActivate: [AuthGuard], title: 'Feedback Analyzer' },

  // Fallback bei ungültiger URL
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
