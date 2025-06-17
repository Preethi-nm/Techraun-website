import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../../header/navigationbar/navigationbar.component';
import enterpriseData from '../../../data/services/enterprise.json';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-enterprise',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './enterprise.component.html',
  styleUrl: './enterprise.component.css'
})
export class EnterpriseComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices =enterpriseData[0].main;
    this.footerServices = enterpriseData[0].footer;
}


}
