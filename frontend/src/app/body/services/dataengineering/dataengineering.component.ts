import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../../header/navigationbar/navigationbar.component';
import dataengineerData from '../../../data/services/dataengineering.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-dataengineering',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './dataengineering.component.html',
  styleUrl: './dataengineering.component.css'
})
export class DataengineeringComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices = dataengineerData[0].main;
    this.footerServices = dataengineerData[0].footer;
}


}
