import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prestataire } from '../interfaces/prestataire';

@Injectable({
    providedIn: 'root'
})
export class PrestataireService {
    private baseUrl = 'http://localhost:8081';

    constructor(private http: HttpClient) { }
    public getPrestataires(): Observable<Prestataire[]> { return this.http.get<Prestataire[]>(`${this.baseUrl}/prestataire/all`) }
    public getAllDesignations(): Observable<string[]> { return this.http.get<string[]>(`${this.baseUrl}/prestataire/all/designation`) }
    public savePrestataire(prestataire: Prestataire): Observable<Prestataire> { return this.http.post<Prestataire>(`${this.baseUrl}/prestataire/save-prestataire`, prestataire) }
    public uploadImage(formData: FormData): Observable<string> {
        return this.http.post<string>(`${this.baseUrl}/prestataire/upload/certificat`, formData, { responseType: 'text' as 'json' });
    }
    public deletePrestataire(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/prestataire/delete/${id}`) }
    public updatePrestataireById(prestataire: Prestataire, id: number): Observable<Prestataire> { return this.http.put<Prestataire>(`${this.baseUrl}/prestataire/update/${id}`, prestataire) }
    public getListOfEquipementsEtalonnées(): Observable<string[]> { return this.http.get<string[]>(`${this.baseUrl}/prestataire/etalonnés/get`) }
}