import { Injectable } from '@angular/core';

export interface AppUser { username: string; role: string; }

@Injectable({ providedIn: 'root' })
export class UserService {
  private currentUser: AppUser | null = null;
  private readonly STORAGE_KEY = 'app_user';

  setUser(username: string): void {
    this.currentUser = { username, role: 'developer' };
    sessionStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.currentUser));
  }

  getUser(): AppUser | null {
    if (!this.currentUser) {
      const stored = sessionStorage.getItem(this.STORAGE_KEY);
      this.currentUser = stored ? JSON.parse(stored) : null;
    }
    return this.currentUser;
  }

  clearUser(): void {
    this.currentUser = null;
    sessionStorage.removeItem(this.STORAGE_KEY);
  }
}