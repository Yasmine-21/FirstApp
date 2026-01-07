import { Injectable,inject } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import{Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Test {
  private http= inject(HttpClient);
  private baseUrl= 'http://localhost:8082/categories';
  getAllcategories(): Observable <any[]> {
   return this.http.get<any[]>(this.baseUrl);
  }
  addCategories(category:any){
    return this.http.post(this.baseUrl, category);
  }
  updateCategories(idCat:any, category:any){
    return this.http.put(`${this.baseUrl}/${idCat}`,category);
      
      
  }
  deleteCategories(idCat:number){

    return this.http.delete(`${this.baseUrl}/${idCat}`);
  }
}
