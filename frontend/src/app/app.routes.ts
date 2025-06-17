import { Routes } from '@angular/router';

export const routes: Routes = [
 {
    path: 'homepage',
    loadComponent: () =>
      import('./body/homepage/homepage.component').then(m => m.HomepageComponent)
  },
  {
    path: '',
    redirectTo: 'homepage',
    pathMatch: 'full'
  },
  {
    path:'services',
    loadChildren:()=>import('./body/services/services.routes').then(m=>m.servicesRoutes)
  },
  {
    path:'industries',
    loadChildren:()=>import('./body/industries/industries.routes').then(m=>m.industriesRoutes)
  },
  {
    path:'partner',
    loadComponent:()=>import('./body/partner/partner.component').then(m=>m.PartnerComponent)
  },
  {
    path:'aboutus',
    loadComponent:()=>import('./body/about-us/about-us.component').then(m=>m.AboutUsComponent)
  },
  {
    path:'contact',
    loadComponent:()=>import('./body/contact/contact.component').then(m=>m.ContactComponent)
  },
  {
    path:'careers',
    loadComponent:()=>import('./body/career/career.component').then(m=>m.CareerComponent)
  }
];
