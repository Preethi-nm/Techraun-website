import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from "../../../header/navigationbar/navigationbar.component";
import artificialData from '../../../data/services/artificial.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-artificial',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './artificial.component.html',
  styleUrl: './artificial.component.css'
})
export class ArtificialComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices =artificialData[0].main;
    this.footerServices = artificialData[0].footer;
}


}
