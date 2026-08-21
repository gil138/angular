import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000'; 

  constructor(private http: HttpClient) { }

  getMotoristas(): Observable<any> {
    return this.http.get(this.baseUrl + '/motoristas');
  }

  getOnibus(): Observable<any> {
    return this.http.get(this.baseUrl + '/onibus');
  }

  getLinhas(): Observable<any> {
    return this.http.get(this.baseUrl + '/linhas');
  }

  salvarEscala(dadosEscala: any): Observable<any> {
    return this.http.post(this.baseUrl + '/escalas', dadosEscala);
  }
}