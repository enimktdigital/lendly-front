import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { ApiClientService } from '../../core/http/api-client.service';

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {
  private readonly authService = inject(AuthService);
  private readonly apiClient = inject(ApiClientService);
  private readonly router = inject(Router);

  protected readonly currentUser = this.apiClient.currentUser;

  protected async logout(): Promise<void> {
    this.apiClient.clearCurrentUser();
    await this.authService.logout();
    await this.router.navigate(['/login']);
  }
}
