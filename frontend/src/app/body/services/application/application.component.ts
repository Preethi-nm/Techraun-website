import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from "../../../header/navigationbar/navigationbar.component";
import applicationData from '../../../data/services/application.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-application',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './application.component.html',
  styleUrl: './application.component.css'
})
export class ApplicationComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices = applicationData[0].main;
    this.footerServices = applicationData[0].footer;
}

}
 