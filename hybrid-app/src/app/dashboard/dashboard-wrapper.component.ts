import { Component, OnInit } from '@angular/core';
import { UserService, AppUser } from '../auth/user.service';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-wrapper',
  templateUrl: './dashboard-wrapper.component.html',
  styleUrls: ['./dashboard-wrapper.component.css'],
  standalone: false
})
export class DashboardWrapperComponent implements OnInit {
  user: AppUser = { username: '', role: '' };
  isLoggedIn = false;

  constructor(
    private userService: UserService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Load current user from service
    const u = this.userService.getUser();
    if (u) this.user = u;
    this.isLoggedIn = this.auth.isLoggedIn();
  }

  logout(): void {
    this.auth.logout();
    this.userService.clearUser();
    this.router.navigate(['/login']);
  }
}