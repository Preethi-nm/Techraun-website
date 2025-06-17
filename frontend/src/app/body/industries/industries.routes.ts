 import { Routes } from "@angular/router";
import { IndustriesComponent } from "./industries.component";

 export const industriesRoutes:Routes=[
    {
        path:'',
        component:IndustriesComponent,
        children:[
            {
                path:'',
                redirectTo:'Education',
                pathMatch: 'full'
            },
            {
                path:'Education',
                loadComponent:()=>import('./education/education.component').then(m=>m.EducationComponent)
            },
            {
                path:'FinancialServices',
                loadComponent:()=>import('./financial/financial.component').then(m=>m.FinancialComponent)
            },
            {
                path:'Healthcare',
                loadComponent:()=>import('./healthcare/healthcare.component').then(m=>m.HealthcareComponent)
            },
            {
                path:'Manufacturing',
                loadComponent:()=>import('./manfacturing/manfacturing.component').then(m=>m.ManfacturingComponent)
            },
            {
                path:'Retail',
                loadComponent:()=>import('./retail/retail.component').then(m=>m.RetailComponent)
            },
            {
                path:'TransportationAndLogistics',
                loadComponent:()=>import('./logistics/logistics.component').then(m=>m.LogisticsComponent)
            },
            {
                path:'RealEstate',
                loadComponent:()=>import('./realestate/realestate.component').then(m=>m.RealestateComponent)
            }
        ]
    }
 ]