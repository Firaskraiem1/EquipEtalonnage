import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Equipement } from 'src/app/interfaces/equipement';
import { User } from 'src/app/interfaces/user';
import { CommunicationService } from 'src/app/services/communication.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  isCollapsed = true;
  isDarkMode: boolean = false;
  userConnected?: User | null;
  userImage?: string;
  admin: boolean = false;
  searchText: string = '';
  equipements: Equipement[] = [];
  constructor(private communicationService: CommunicationService, private router: Router) {
    const userJson = localStorage.getItem('user');
    if (userJson != null) {
      this.userConnected = JSON.parse(userJson);
    }
  }
  ngOnInit() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
      this.router.navigate(['/menu/dashboard']);
    }
    const userJson = localStorage.getItem('user');
    if (userJson != null) {
      const userConnected: User = JSON.parse(userJson);
      this.userConnected = userConnected;
      this.userImage = userConnected?.image;
      if (userConnected?.email == "admin") {
        this.admin = true;
      }
    }
    // this.communicationService.user$.subscribe(user => {
    //   this.userConnected = user;
    //   this.userImage = this.userConnected?.image;
    //   if (this.userConnected?.email == "admin") {
    //     this.admin = true;
    //   }
    // });
    this.communicationService.equipements$.subscribe(equipements => {
      this.equipements = equipements;
      console.log("Equipements received in MenuComponent:", this.equipements); // Debugging
    });
  }

  searchEquipment(): void {
    if (this.equipements != null) {
      const filteredEquipements = this.equipements.filter(equipement =>
        equipement.codeEquipement.toLowerCase().includes(this.searchText.toLowerCase()) ||
        equipement.designation.toLowerCase().includes(this.searchText.toLowerCase()) ||
        equipement.codeMateriel.toLowerCase().includes(this.searchText.toLowerCase()) ||
        equipement.affectation.toLowerCase().includes(this.searchText.toLowerCase()) ||
        equipement.emplacement.toLowerCase().includes(this.searchText.toLowerCase()) ||
        equipement.etendueMesure.toLowerCase().includes(this.searchText.toLowerCase())
      );
      console.log("Filtered Equipements:", filteredEquipements); // Debugging
      this.communicationService.setFilteredEquipements(filteredEquipements);

    }
  }
  openModelDeconnexion(mode: string) {
    const container = document.getElementById('main-container');
    const button = document.createElement('button');
    button.type = 'button';
    button.style.display = 'none';
    button.setAttribute('data-toggle', 'modal');
    if (mode === 'delete') {
      button.setAttribute('data-target', '#deleteModal');
    }
    container?.appendChild(button);
    button.click();
  }
  logout() {
    localStorage.setItem('user', '');
    localStorage.setItem('isLoggedIn', 'false');
    this.router.navigate(['/home']);
  }
}
