import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { UpgradeModule } from '@angular/upgrade/static';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing-module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { DashboardWrapperComponent } from './dashboard/dashboard-wrapper.component';
import { NewFeatureComponent } from './new-feature/new-feature.component';
import { legacyModule } from './angularjs/angularjs.module';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardWrapperComponent,
    NewFeatureComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    UpgradeModule,
    RouterModule,
    AppRoutingModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor(private upgrade: UpgradeModule) {}

  ngDoBootstrap() {
    this.upgrade.bootstrap(document.body, [legacyModule.name], { strictDi: false });
  }
}