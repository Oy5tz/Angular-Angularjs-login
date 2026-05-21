import { Component } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { UserService } from '../auth/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-feature',
  templateUrl: './new-feature.component.html',
  styleUrls: ['./new-feature.component.css'],
  standalone: false
})
export class NewFeatureComponent {
  constructor(
    public auth: AuthService,
    public userService: UserService,
    private router: Router
  ) {}

  logout(): void {
    this.auth.logout();
    this.userService.clearUser();
    this.router.navigate(['/login']);
  }
}