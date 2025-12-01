import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Equipement } from 'src/app/interfaces/equipement';
import { EquipementService } from 'src/app/services/equipement.service';
import { MatDialog } from '@angular/material/dialog';
import { CommunicationService } from 'src/app/services/communication.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Router } from '@angular/router';
@Component({
  selector: 'app-equipement',
  templateUrl: './equipement.component.html',
  styleUrls: ['./equipement.component.css']
})
export class EquipementComponent implements OnInit {
  equipementForm: FormGroup;
  etendueDeMesureOptions: string[] = ['30 cm', '100 cm', '200 cm'];
  pageIndex = 1;
  editForm: boolean = false;
  equipements: Equipement[] = [];
  equipementSelected?: Equipement;
  formOpen: boolean = false;
  deletedEquipement?: Equipement;
  etendueSelected?: string;
  filteredEquipements: Equipement[] = [];
  constructor(private fb: FormBuilder, private equipementService: EquipementService, private communicationService: CommunicationService, private notification: NzNotificationService, private router: Router) {
    this.equipementForm = this.fb.group({
      designation: ['', [Validators.required, Validators.minLength(3)]],
      codeEquipement: ['', [Validators.required, Validators.pattern(/^[A-Z]-\d{3}$/)]],
      affectation: ['', [Validators.required, Validators.minLength(3)]],
      codeMateriel: ['', [Validators.required, Validators.minLength(3)]],
      etendueMesure: ['', Validators.required],
      emplacement: ['', [Validators.required, Validators.minLength(2)]]
    });
  }
  ngOnInit(): void {
    this.communicationService.setOpen(false);
    // S'abonne aux changements de la liste filtrée des équipements
    this.communicationService.filteredEquipements$.subscribe(equipements => {
      console.log("Filtered equipments received:", equipements); //
      this.filteredEquipements = equipements;
      this.equipements = this.filteredEquipements;
    });
    this.getEquipements();
  }
  public getEquipements(): void {
    this.equipementService.getEquipements().subscribe((response: Equipement[]) => {
      this.equipements = response;
      console.log("Initial equipments:", this.equipements); // Debugging
      this.communicationService.setEquipements(this.equipements);
    });
  }
  public addEquipement(): void {
    if (this.equipementForm.valid) {
      const equipement: Equipement = this.equipementForm.value;
      console.log(this.equipementForm.value);
      this.equipementService.addEquipement(equipement).subscribe((response: Equipement) => {
        this.getEquipements();
        this.equipementForm.reset();
        this.editForm = false;
        this.formOpen = false;
        this.createNotification('success', 'Equipement ajouté avec succès', '');
      }, (error: HttpErrorResponse) => {
        this.createNotification('error', 'Erreur', '');
      });
    } else {
      this.createNotification('error', 'Champs vides!', '');
    }
  }

  public updateEquipement(): void {

    if (this.equipementSelected != null) {
      const newEquipement: Equipement = this.equipementForm.value;
      this.equipementService.updateEquipementById(newEquipement, this.equipementSelected.id).subscribe((response: Equipement) => {
        this.getEquipements();
        this.equipementForm.reset();
        this.editForm = false;
        this.formOpen = false;
        this.createNotification('success', 'Equipement modifié avec succès', '');
      }, (error: HttpErrorResponse) => {
        this.createNotification('error', 'Erreur', '');
      });
    }
  }
  public deleteEquipement(equipement: Equipement): void {
    if (equipement && equipement.id) {
      this.equipementService.deleteEquipement(equipement.id).subscribe(() => {
        this.getEquipements();
        this.createNotification('info', 'Equipement supprimé avec succès', '');
      }, (error: HttpErrorResponse) => {
        this.createNotification('error', 'Erreur', '');
      });
    }
  }
  onCancel(): void {
    this.equipementForm.reset();
    this.formOpen = false;
  }
  onCancelEdit(): void {
    this.equipementForm.reset();
    this.editForm = false;
    this.formOpen = false;
  }

  onPageChange(pageIndex: number): void {
    this.pageIndex = pageIndex;
    // Handle page change logic here, e.g., fetch new data based on page index
  }
  onChangeForm(equipement: Equipement) {
    if (equipement != null) {
      this.equipementSelected = equipement;
      this.etendueSelected = this.equipementSelected.etendueMesure;
      this.formOpen = false;
      this.editForm = true;
      this.setValueForm(this.equipementSelected);
    }

  }
  setValueForm(equipement: Equipement) {
    this.equipementForm.patchValue({
      designation: equipement.designation,
      codeEquipement: equipement.codeEquipement,
      affectation: equipement.affectation,
      codeMateriel: equipement.codeMateriel,
      etendueMesure: equipement.etendueMesure,
      emplacement: equipement.emplacement
    });

  }
  openForm() {
    this.scrollToAddForm();
    this.formOpen = true;
    this.editForm = false;
  }
  scrollToUpdateForm() {
    const updateSection = document.getElementById('modifier');
    if (updateSection) {
      updateSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  scrollToAddForm() {
    const ajoutSection = document.getElementById('ajouter');
    if (ajoutSection) {
      ajoutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  public onOpenModal(equipement: Equipement, mode: string): void {
    const container = document.getElementById('main-container');
    const button = document.createElement('button');
    button.type = 'button';
    button.style.display = 'none';
    button.setAttribute('data-toggle', 'modal');
    if (mode === 'delete') {
      this.deletedEquipement = equipement;
      button.setAttribute('data-target', '#deleteEquipementModal');
    }
    container?.appendChild(button);
    button.click();
  }
  createNotification(type: string, message: string, title: string): void {
    this.notification.create(
      type,
      title,
      message
    );
  }
  addPrestataire(equipement: Equipement) {
    if (equipement != null) {
      this.communicationService.setEquipement(equipement);
      this.communicationService.setOpen(true);
      this.router.navigate(['/menu/prestataire']);

    }

  }

}
