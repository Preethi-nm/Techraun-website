import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(private http:HttpClient) { }

  contactPage(contactObj:any){
    return this.http.post<any>(environment.apiUrl+'/api/contact',contactObj)
  }
  sendEmailService(email:string){
    return this.http.post<any>(environment.apiUrl+'/api/send-email',{email:email})
  }
}
