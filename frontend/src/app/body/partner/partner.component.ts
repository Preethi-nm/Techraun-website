import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../header/navigationbar/navigationbar.component';
import partnerData from '../../data/partner/partner.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-partner',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.css'
})
export class PartnerComponent  implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices =  partnerData[0].main;
    this.footerServices =  partnerData[0].footer;
}

}
