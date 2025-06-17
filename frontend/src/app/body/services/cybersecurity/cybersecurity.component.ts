import { Component, OnInit } from '@angular/core';
import { NavigationbarComponent } from '../../../header/navigationbar/navigationbar.component';
import cybersecurityData from '../../../data/services/cyberSecurity.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-cybersecurity',
  imports: [NavigationbarComponent,CommonModule,FormsModule],
  templateUrl: './cybersecurity.component.html',
  styleUrl: './cybersecurity.component.css'
})
export class CybersecurityComponent implements OnInit{
  mainServices: any[] = [];
  footerServices: any[] = [];
ngOnInit(): void {
 this.mainServices = cybersecurityData[0].main;
    this.footerServices = cybersecurityData[0].footer;
}


}
