import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { IphoneComponent } from './navigratingcomponents/iphone/iphone.component';
import { AndroidComponent } from './navigratingcomponents/android/android.component';
import { HelpComponent } from './navigratingcomponents/help/help.component';
import { CompanyComponent } from './navigratingcomponents/company/company.component';
import { SigninComponent } from './navigratingcomponents/signin/signin.component';
import { WelcomeComponent } from './navigratingcomponents/welcome/welcome.component';
import { PagenotfoundComponent } from './navigratingcomponents/pagenotfound/pagenotfound.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    IphoneComponent,
    AndroidComponent,
    HelpComponent,
    CompanyComponent,
    SigninComponent,
    WelcomeComponent,
    PagenotfoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
