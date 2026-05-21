import * as angular from 'angular';
import { downgradeInjectable } from '@angular/upgrade/static';
import { AuthService } from '../auth/auth.service';
import { UserService } from '../auth/user.service';
import { Router } from '@angular/router';

export const legacyModule = angular
  .module('legacyApp', [])
  .factory('authService', downgradeInjectable(AuthService))
  .factory('userService', downgradeInjectable(UserService))
  .factory('ngRouter', downgradeInjectable(Router))
  .controller('DashboardController', [
    '$scope', '$interval', 'authService', 'userService', 'ngRouter',
    function($scope: any, $interval: any, authService: any, userService: any, ngRouter: any) {
      // Polling function to continuously sync with services
      const syncData = () => {
        $scope.user = userService.getUser() || { username: 'Unknown', role: 'N/A' };
        $scope.isLoggedIn = authService.isLoggedIn();
      };
      
      // Initial sync
      syncData();
      
      // Poll every 50ms to pick up changes from services
      const poller = $interval(syncData, 50);
      
      // Clean up interval on scope destroy
      $scope.$on('$destroy', () => {
        $interval.cancel(poller);
      });
      
      $scope.logout = function() {
        authService.logout();
        userService.clearUser();
        // Use location.href for reliable navigation from AngularJS context
        window.location.href = '/login';
      };
    }
  ]);