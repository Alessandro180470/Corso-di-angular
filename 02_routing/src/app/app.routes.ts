import { Routes } from '@angular/router';
import { Contatti } from './contatti/contatti';
import { Home } from './home/home';
import { ChiSiamo } from './chi-siamo/chi-siamo';
import { Servizi } from './servizi/servizi';      

export const routes: Routes = [
    {path:"", redirectTo:"home", pathMatch:"full"},
    {path: "home", component:Home},
    {path: "about",component:ChiSiamo},
    {path: "contact-us",component:Contatti},
    {path: "servizi",component:Servizi}
];
 

