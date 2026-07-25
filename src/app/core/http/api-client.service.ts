import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import type { components } from '../api/generated/api-types';
import { runtimeConfig } from '../config/runtime-config';

type AuthenticatedUser = components['schemas']['AuthenticatedUser'];
type AuthenticatedUserResponse = components['schemas']['AuthenticatedUserResponse'];

@Injectable({ providedIn: 'root' })
export class ApiClientService {
  private readonly http = inject(HttpClient);
  private readonly currentUserState = signal<AuthenticatedUser | null>(null);

  readonly currentUser = this.currentUserState.asReadonly();

  loadCurrentUser(): Observable<AuthenticatedUserResponse> {
    return this.http
      .get<AuthenticatedUserResponse>(`${runtimeConfig.apiBaseUrl}/auth/me`)
      .pipe(tap((response) => this.currentUserState.set(response.data)));
  }

  clearCurrentUser(): void {
    this.currentUserState.set(null);
  }
}
