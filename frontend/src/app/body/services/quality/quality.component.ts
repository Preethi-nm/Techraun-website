import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../../header/navigationbar/navigationbar.component';
import qualityData from '../../../data/services/quality.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-quality',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './quality.component.html',
  styleUrl: './quality.component.css'
})
export class QualityComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices = qualityData[0].main;
    this.footerServices =qualityData[0].footer;
}


}
