import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Equipement } from '../interfaces/equipement';
import { User } from '../interfaces/user';
@Injectable({
    providedIn: 'root'
})
export class UserService {
    private apiServerUrl = 'http://localhost:8081';
    constructor(private http: HttpClient) { }
    public getUsers(): Observable<User[]> { return this.http.get<User[]>(`${this.apiServerUrl}/user/all`) }
    public addUser(user: User): Observable<User> { return this.http.post<User>(`${this.apiServerUrl}/user/add`, user) }
    public updateUserById(user: User, id: number): Observable<User> { return this.http.put<User>(`${this.apiServerUrl}/user/update/${id}`, user) }
    public deleteUser(id: number): Observable<void> { return this.http.delete<void>(`${this.apiServerUrl}/user/delete/${id}`) }
    public uploadImage(formData: FormData): Observable<string> {
        return this.http.post<string>(`${this.apiServerUrl}/user/upload/image`, formData, { responseType: 'text' as 'json' });
    }
    public login(email: string, motdepasse: string): Observable<any> {
        return this.http.post<string>(`${this.apiServerUrl}/user/login`, { email, motdepasse });
    }
    public getUserConnected(email: string): Observable<User> { return this.http.get<User>(`${this.apiServerUrl}/user/get/${email}`) }
}