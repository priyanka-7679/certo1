import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './navigratingcomponents/welcome/welcome.component';
import { PagenotfoundComponent } from './navigratingcomponents/pagenotfound/pagenotfound.component';
import { AndroidComponent } from './navigratingcomponents/android/android.component';
import { IphoneComponent } from './navigratingcomponents/iphone/iphone.component';
import { HelpComponent } from './navigratingcomponents/help/help.component';
import { CompanyComponent } from './navigratingcomponents/company/company.component';
import { SigninComponent } from './navigratingcomponents/signin/signin.component';

const routes: Routes = [
  {path:'',component:WelcomeComponent},
  {path:"android",component:AndroidComponent},
  {path:"iphone",component:IphoneComponent},
  {path:"help",component:HelpComponent},
  {path:"company",component:CompanyComponent},
  {path:"signin",component:SigninComponent},
  {path:'**',component:PagenotfoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
