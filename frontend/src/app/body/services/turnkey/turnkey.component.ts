import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../../header/navigationbar/navigationbar.component';
import turnkeyData from '../../../data/services/turnkey.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-turnkey',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './turnkey.component.html',
  styleUrl: './turnkey.component.css'
})
export class TurnkeyComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices = turnkeyData [0].main;
    this.footerServices = turnkeyData [0].footer;
}


}
