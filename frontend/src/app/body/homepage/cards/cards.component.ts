import { Component, OnInit } from '@angular/core';
import homepagedata from '../../../data/homepage/home.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-cards',
  imports: [CommonModule,FormsModule],
  templateUrl: './cards.component.html',
  styleUrl: './cards.component.css'
})
export class CardsComponent implements OnInit {
   footerServices: any[] = [];
   ngOnInit(): void {
this.footerServices = homepagedata[0].footer;
}
}
