import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Equipement } from '../interfaces/equipement';
@Injectable({
  providedIn: 'root'
})
export class EquipementService {
  private apiServerUrl = 'http://localhost:8081';
  constructor(private http: HttpClient) { }
  public getEquipements(): Observable<Equipement[]> { return this.http.get<Equipement[]>(`${this.apiServerUrl}/equipement/all`) }
  public addEquipement(equipement: Equipement): Observable<Equipement> { return this.http.post<Equipement>(`${this.apiServerUrl}/equipement/add`, equipement) }
  public updateEquipementById(equipement: Equipement, id: number): Observable<Equipement> { return this.http.put<Equipement>(`${this.apiServerUrl}/equipement/update/${id}`, equipement) }
  public deleteEquipement(id: number): Observable<void> { return this.http.delete<void>(`${this.apiServerUrl}/equipement/delete/${id}`) }
  public getTotalNumberOfEquipements(): Observable<number> { return this.http.get<number>(`${this.apiServerUrl}/equipement/numberOfEquipments`) }
  public getListOfEmplacements(): Observable<string[]> { return this.http.get<string[]>(`${this.apiServerUrl}/equipement/emplacements`) }
  public getTotalNumberIn(emplacement: string): Observable<number> {
    return this.http.get<number>(`${this.apiServerUrl}/equipement/emplacement/get?emplacement=${encodeURIComponent(emplacement)}`);
  }
  public getTotalNumberOfdesignation(designation: string): Observable<number> {
    return this.http.get<number>(`${this.apiServerUrl}/equipement/numberOfdesignation?designation=${encodeURIComponent(designation)}`);
  }
}

