import { HttpClient, HttpErrorResponse, HttpEventType } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Prestataire } from 'src/app/interfaces/prestataire';
import { PrestataireService } from 'src/app/services/prestataire.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { CommunicationService } from 'src/app/services/communication.service';
import { Equipement } from 'src/app/interfaces/equipement';


@Component({
  selector: 'app-prestataire',
  templateUrl: './prestataire.component.html',
  styleUrls: ['./prestataire.component.css']
})
export class PrestataireComponent implements OnInit {
  editForm: boolean = false;
  formOpen: boolean = false;
  pageIndex = 1;
  designationSelected?: string;
  deletedPrestataire?: Prestataire;
  equipementsDesignations: string[] = [];
  prestataireForm: FormGroup;
  prestataires: Prestataire[] = [];
  selectedFile: File | null = null;
  selectedFileName: string | undefined;
  prestataireSelected?: Prestataire;
  constructor(private fb: FormBuilder, private prestataireService: PrestataireService, private notification: NzNotificationService, private communicationService: CommunicationService) {
    this.prestataireForm = this.fb.group({
      designation: ['', [Validators.required]],
      prestataire: ['', [Validators.required, Validators.minLength(3)]],
      contactPrestataire: ['', [Validators.required, Validators.minLength(8)]],
      lieuEtalonnage: ['', [Validators.required, Validators.minLength(3)]],
      dateEtalonnage: ['', [Validators.required]],
      dateFuturEtalonnage: ['', [Validators.required,]],
      certificatEtalonnage: [''],
    },);


  }
  ngOnInit(): void {
    this.getPrestataires();
    this.prestataireService.getAllDesignations().subscribe((response: string[]) => {
      this.equipementsDesignations = response;
    });
    this.communicationService.equipement$.subscribe(equipement => {
      if (equipement != null) {
        console.log(equipement);
        this.designationSelected = equipement.designation;
      }
    });
    this.communicationService.open$.subscribe(open => {
      if (open == true) {
        this.formOpen = true;
        this.scrollToAddForm();
      }

    })
  }
  prestataireForm1?: FormGroup;

  onSubmit(): void {
    const prestataire: Prestataire = this.prestataireForm.value;
    const dateEtalonnage = this.prestataireForm.get('dateEtalonnage')?.value;
    const dateFuturEtalonnage = this.prestataireForm.get('dateFuturEtalonnage')?.value;

    // Fonction utilitaire pour vérifier la validité des dates
    const isDateInPast = (date: any): boolean => {
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Réinitialiser les heures, minutes, secondes et millisecondes à 0

      const parsedDate = new Date(date);
      parsedDate.setHours(0, 0, 0, 0); // Réinitialiser les heures, minutes, secondes et millisecondes à 0

      return !isNaN(parsedDate.getTime()) && parsedDate < today;
    };

    if (this.prestataireForm.valid && this.selectedFile != null && new Date(dateFuturEtalonnage) > new Date(dateEtalonnage) && !isDateInPast(dateFuturEtalonnage)) {
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.selectedFile.name);
      this.prestataireService.uploadImage(formData).subscribe(
        (certificatName: string) => {
          prestataire.certificatEtalonnage = certificatName.toString();
          this.prestataireService.savePrestataire(prestataire).subscribe(
            (response: Prestataire) => {
              this.getPrestataires();
              this.communicationService.setOpen(false);
              this.createNotification('success', 'Prestataire ajouté avec succès', '');
              this.prestataireForm.reset();
              this.selectedFileName = "";
              this.selectedFile = null;
              this.formOpen = false;
            },
            (error: HttpErrorResponse) => {
              this.prestataireForm.reset();
              this.createNotification('error', 'Erreur', '');
            }
          );
        },
      );
    } else {
      if (isDateInPast(dateFuturEtalonnage)) {
        this.createNotification('error', "La date futur d'étalonnage ne doit pas être au passé!", '');
      }
      if (new Date(dateFuturEtalonnage) <= new Date(dateEtalonnage)) {
        this.createNotification('error', "La date futur d'étalonnage doit être supérieure à la date d\'étalonnage.", '');
      }
      if (this.prestataireForm.invalid) {
        this.createNotification('error', 'Champs vides!', '');
      }

    }
  }
  public updatePrestataire(): void {

    const newPrestataire: Prestataire = this.prestataireForm.value;
    if (this.selectedFile != null && this.prestataireForm.valid) {
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.selectedFile.name);

      this.prestataireService.uploadImage(formData).subscribe(
        (certificatName: string) => {
          newPrestataire.certificatEtalonnage = certificatName.toString();
          if (this.prestataireSelected != null) {
            this.prestataireService.updatePrestataireById(newPrestataire, this.prestataireSelected.id).subscribe(
              (response: Prestataire) => {
                console.log(response);
                this.getPrestataires();
                this.formOpen = false;
                this.prestataireForm.reset();
                this.editForm = false;
                this.selectedFileName = "";
                this.selectedFile = null;
                this.createNotification('success', 'Prestataire modifié avec succès', '');
              },
              (error: HttpErrorResponse) => {
                this.createNotification('error', 'Erreur', '');
              }
            );
          }
        },
      );

    }
  }
  onChangeForm(prestataire: Prestataire) {
    this.scrollToUpdateForm();
    this.formOpen = false;
    this.editForm = true;
    if (prestataire && prestataire.id) {
      this.designationSelected = prestataire.designation;
      this.prestataireForm.setValue({
        designation: prestataire.designation,
        prestataire: prestataire.prestataire,
        contactPrestataire: prestataire.contactPrestataire,
        lieuEtalonnage: prestataire.lieuEtalonnage,
        dateEtalonnage: prestataire.dateEtalonnage,
        dateFuturEtalonnage: prestataire.dateFuturEtalonnage,
        certificatEtalonnage: prestataire.certificatEtalonnage,
      });
    }

    this.prestataireSelected = prestataire;
  }
  onCancelEdit(): void {
    this.prestataireForm.reset();
    this.editForm = false;
    this.formOpen = false;
  }
  scrollToUpdateForm() {
    const updateSection = document.getElementById('modifier');
    if (updateSection) {
      updateSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  public deletePrestataire(prestataire: Prestataire): void {
    if (prestataire && prestataire.id) {
      this.prestataireService.deletePrestataire(prestataire.id).subscribe(() => {
        this.getPrestataires();
        this.createNotification('info', 'Prestataire supprimé avec succès', '');
      }, (error: HttpErrorResponse) => {
        this.createNotification('error', 'Erreur', '');
      });
    }
  }
  public onOpenModal(prestataire: Prestataire, mode: string): void {
    const container = document.getElementById('main-container');
    const button = document.createElement('button');
    button.type = 'button';
    button.style.display = 'none';
    button.setAttribute('data-toggle', 'modal');
    if (mode === 'delete') {
      this.deletedPrestataire = prestataire;
      button.setAttribute('data-target', '#deletePrestataireModal');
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
  openForm() {
    this.scrollToAddForm();
    this.formOpen = true;
    this.editForm = false;
  }
  scrollToAddForm() {
    const ajoutSection = document.getElementById('ajouter');
    if (ajoutSection) {
      ajoutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile != null) {
      this.selectedFileName = this.selectedFile.name;
    } else {
      this.selectedFileName = "choisir une image";
    }
  }
  onCancel(): void {
    this.prestataireForm.reset();
    this.formOpen = false;
    this.selectedFileName = "";
    this.communicationService.setOpen(false);
  }
  public getPrestataires(): void {
    this.prestataireService.getPrestataires().subscribe((response: Prestataire[]) => {
      this.prestataires = response;
      // console.log("Initial equipments:", this.prestataires); // Debugging
      // this.communicationService.set(this.prestataires);
    });
  }
}