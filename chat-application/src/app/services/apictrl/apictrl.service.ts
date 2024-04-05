import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApictrlService {
  constructor(
    private http: HttpClient,
  ) { }

  base_url:string = 'http://192.168.1.6:3001/';


  postMethod(endpoint:string, data:any): Observable<any>{
    let token: string = JSON.parse(localStorage.getItem('x-auth-sb')!);
    let authToken: string;
    let url: string = this.base_url + endpoint;
    let header;
    if (token) {
      authToken = "Bearer " + token;
      header = new HttpHeaders().set('Authorization', authToken);
    }
    if (header) {
      return this.http.post(url, data, { headers: header });
    }
    return this.http.post(url, data);
  }

  getMethod(endpoint:string): Observable<any>{
    let authToken: string;
    let token: string = JSON.parse(localStorage.getItem('x-auth-sb')!);
    let url: string = this.base_url + endpoint;
    let header;
    if (token) {
      authToken = "Bearer " + token;
      header = new HttpHeaders().set('Authorization', authToken);
    }
    if (header) {
      return this.http.get(url, { headers: header });
    }
    return this.http.get(url);
  }

  deleteMethod(endpoint:string): Observable<any> {
    let token: string = JSON.parse(localStorage.getItem('x-auth-sb')!);
    let authToken: string;
    let url: string = this.base_url + endpoint;
    let header;
    if (token) {
      authToken = "Bearer " + token;
      header = new HttpHeaders().set('Authorization', authToken);
    }
    if (header) {
      return this.http.delete(url, { headers: header });
    }
    return this.http.delete(url);
  }

  updateMethod(endpoint:string, data:any, isFile?:any): Observable<any> {
    let token: string = JSON.parse(localStorage.getItem('x-auth-sb')!);
    let authToken: string;
    let url: string = this.base_url + endpoint;
    let header;
    if (token) {
      authToken = "Bearer " + token;
      header = new HttpHeaders().set('Authorization', authToken);
    }
    if (header) {
      return this.http.put(url, data, { headers: header });
    }
    return this.http.put(url, data);
  }
}
