import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../../header/navigationbar/navigationbar.component';
import softwareData from '../../../data/services/software.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-software',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './software.component.html',
  styleUrl: './software.component.css'
})
export class SoftwareComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices = softwareData[0].main;
    this.footerServices = softwareData[0].footer;
}


}
