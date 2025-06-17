import { Component, NgModule, OnInit } from '@angular/core';
import { NavigationbarComponent } from "../../header/navigationbar/navigationbar.component";
import { CommonModule } from '@angular/common';
import{FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators}from '@angular/forms'
import { ContactService } from '../../services/contact.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [NavigationbarComponent,CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent implements OnInit{
constructor(private contactService:ContactService,private formbuilder:FormBuilder,private router:Router){}
contactForm!:FormGroup;
ngOnInit(): void {
  this.contactForm=this.formbuilder.group({
    firstname:['',Validators.required],
    lastname:['',Validators.required],
    email:['',Validators.compose([Validators.required,Validators.email])],
    phonenumber:['',Validators.required],
    country:['',Validators.required],
    questionOne:['',Validators.required],
    questionTwo:['',Validators.required],
      whatsapp: [''], // optional field
      message: [''] 

  });
}

contact(){

   if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched(); // mark fields so errors show
      return;
    }
    
  console.log(this.contactForm.value)
  this.contactService.contactPage(this.contactForm.value).subscribe({
    next:(res)=>{
      alert('your contact saved',);
       this.contactForm.reset();
    },
    error:(err)=>{
      console.log(err);
      alert('Something went wrong. Try again.');
    }
  });

    this.contactService.sendEmailService(this.contactForm.value.email).subscribe({
    next:(res)=>{
      alert(res.message)
    },
    error:(err)=>{
      alert("error");
    }
  })
  
}

}
