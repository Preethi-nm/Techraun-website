import { Routes } from "@angular/router";
import { ServicesComponent } from "./services.component";

export const servicesRoutes:Routes=[
    {
        path:'',
        component:ServicesComponent,
        children:[
             {
        path: '',
        redirectTo: 'ApplicationDevelopment&Maintenance',
        pathMatch: 'full'
      },
            {
                path:'ApplicationDevelopment&Maintenance',
                loadComponent:()=>import('./application/application.component').then(m=>m.ApplicationComponent)
            },
            {
                path:'ArtificialIntelligence',
                loadComponent:()=>import('./artificial/artificial.component').then(m=>m.ArtificialComponent)
            },
            {
                path:'CloudSolutions',
                loadComponent:()=>import('./cloud/cloud.component').then(m=>m.CloudComponent)
            },
            {
                path:'Cybersecurity',
                loadComponent:()=>import('./cybersecurity/cybersecurity.component').then(m=>m.CybersecurityComponent)
            },
            {
                path:'DataEngineering',
                loadComponent:()=>import('./dataengineering/dataengineering.component').then(m=>m.DataengineeringComponent)
            },
            {
                path:'EnterpriseApplicationsandIntegrations',
                loadComponent:()=>import('./enterprise/enterprise.component').then(m=>m.EnterpriseComponent)
            },
            {
                path:'QualityAssuranceandEngineering',
                loadComponent:()=>import('./quality/quality.component').then(m=>m.QualityComponent)
            },
            {
                path:'SoftwareProductEngineering',
                loadComponent:()=>import('./software/software.component').then(m=>m.SoftwareComponent)
            },
            {
                path:'EnterpriseTurnkeySolutions',
                loadComponent:()=>import('./turnkey/turnkey.component').then(m=>m.TurnkeyComponent)
            }
        ]
    }
]