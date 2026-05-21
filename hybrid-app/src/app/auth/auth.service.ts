import { Injectable } from '@angular/core';

const TOKEN_KEY = 'hybrid_demo_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly SIMULATED_TOKEN = 'simulated-token::demo-user';

  login(username: string, password: string): boolean {
    if (username && password) {
      sessionStorage.setItem(TOKEN_KEY, this.SIMULATED_TOKEN);
      return true;
    }
    return false;
  }

  logout(): void { sessionStorage.removeItem(TOKEN_KEY); }
  isLoggedIn(): boolean { return !!sessionStorage.getItem(TOKEN_KEY); }
  getToken(): string | null { return sessionStorage.getItem(TOKEN_KEY); }
}