import { Component, OnInit } from '@angular/core';
import homepagedata from '../../../data/homepage/home.json'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-cardflip',
  imports: [CommonModule,FormsModule],
  templateUrl: './cardflip.component.html',
  styleUrl: './cardflip.component.css'
})
export class CardflipComponent implements OnInit{
 mainServices: any[] = [];
 ngOnInit(): void {
   this.mainServices=homepagedata[0].main;
 }
}
