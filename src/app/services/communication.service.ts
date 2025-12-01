
import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { BehaviorSubject } from 'rxjs';
import { Equipement } from '../interfaces/equipement';

@Injectable({
    providedIn: 'root'
})

export class CommunicationService {
    // private userSubject = new BehaviorSubject<User | null>(null);
    // user$ = this.userSubject.asObservable();
    private equipementsSubject = new BehaviorSubject<Equipement[]>([]);
    equipements$ = this.equipementsSubject.asObservable();
    private filteredEquipementsSubject = new BehaviorSubject<Equipement[]>([]);
    filteredEquipements$ = this.filteredEquipementsSubject.asObservable();
    private equipementSubject = new BehaviorSubject<Equipement | null>(null);
    equipement$ = this.equipementSubject.asObservable();
    private openSubject = new BehaviorSubject<Boolean | null>(null);
    open$ = this.openSubject.asObservable();
    // setUser(user: User) {
    //     this.userSubject.next(user);
    // }

    // getUser(): User | null {
    //     return this.userSubject.value;
    // }
    setEquipements(equipements: Equipement[]) {
        this.equipementsSubject.next(equipements);
    }

    getEquipements(): Equipement[] {
        return this.equipementsSubject.value;
    }
    setFilteredEquipements(equipements: Equipement[]) {
        this.filteredEquipementsSubject.next(equipements);
    }

    getFilteredEquipements(): Equipement[] {
        return this.filteredEquipementsSubject.value;
    }
    setEquipement(equipement: Equipement) {
        this.equipementSubject.next(equipement);
    }

    getEquipement(): Equipement | null {
        return this.equipementSubject.value;
    }
    setOpen(bool: Boolean) {
        this.openSubject.next(bool);
    }

    getOpen(): Boolean | null {
        return this.openSubject.value;
    }
}