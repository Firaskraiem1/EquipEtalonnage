import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { Equipement } from 'src/app/interfaces/equipement';
import { User } from 'src/app/interfaces/user';
import { CommunicationService } from 'src/app/services/communication.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  public users: User[] = [];
  deleteUser?: User;
  userForm: FormGroup;
  editForm: boolean = false;
  formOpen: boolean = false;
  deleted: boolean = false;
  userSelected?: User;
  selectedFile: File | null = null;
  selectedFileName: string | undefined;
  passwordVisible: boolean = false;
  constructor(private fb: FormBuilder, private userService: UserService, private notification: NzNotificationService, private communicationService: CommunicationService) {
    this.userForm = this.fb.group({
      utilisateur: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.maxLength(8), Validators.minLength(8), Validators.pattern('^[0-9]+$')]],
      motdepasse: ['', [Validators.required, Validators.minLength(6)]],
      image: ['',]
    });
  }
  ngOnInit() {
    this.communicationService.setOpen(false);
    this.getUsers();
  }
  public getUsers(): void {
    this.userService.getUsers().subscribe(
      (response: User[]) => {
        this.users = response;
      },
      (error: HttpErrorResponse) => {
        this.createNotification('error', 'Erreur', '');
      }
    );
  }
  public onAddUser(): void {
    const user: User = this.userForm.value;
    if (this.selectedFile != null && this.userForm.valid) {
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.selectedFile.name);
      this.userService.uploadImage(formData).subscribe(
        (imageName: string) => {
          user.image = imageName.toString();
          this.userService.addUser(user).subscribe(
            (response: User) => {
              console.log(response);
              this.getUsers();
              this.userForm.reset();
              this.formOpen = false;
              this.selectedFileName = "";
              this.selectedFile = null;
              this.createNotification('success', 'Utilisateur ajouté avec succès', '');
            },
            (error: HttpErrorResponse) => {

              this.userForm.reset();
              this.createNotification('error', 'Erreur', '');
            }
          );
        },
      );
    } else {
      if (this.userForm.valid) {
        this.userService.addUser(user).subscribe(
          (response: User) => {
            console.log(response);
            this.getUsers();
            this.userForm.reset();
            this.formOpen = false;
            this.selectedFileName = "";
            this.selectedFile = null;
            this.createNotification('success', 'Utilisateur ajouté avec succès', '');
          },
          (error: HttpErrorResponse) => {

            this.userForm.reset();
            this.createNotification('error', 'Erreur', '');
          }
        );
      } else {
        this.createNotification('error', 'Champs vides!', '');
      }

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
  public onUpdateUser(): void {
    const newUser: User = this.userForm.value;
    if (this.selectedFile != null && this.userForm.valid) {
      const formData = new FormData();
      formData.append('file', this.selectedFile, this.selectedFile.name);
      // const user: User = this.userForm.value;
      this.userService.uploadImage(formData).subscribe(
        (imageName: string) => {
          newUser.image = imageName.toString();
          if (this.userSelected != null) {
            this.userService.updateUserById(newUser, this.userSelected.id).subscribe(
              (response: User) => {
                console.log(response);
                this.getUsers();
                this.formOpen = false;
                this.userForm.reset();
                this.editForm = false;
                this.selectedFileName = "";
                this.selectedFile = null;
                this.createNotification('success', 'Utilisateur modifié avec succès', '');
              },
              (error: HttpErrorResponse) => {
                this.createNotification('error', 'Erreur', '');
              }
            );
          }
        },
      );

    } else {
      if (this.userSelected != null && this.userForm.valid) {
        this.userService.updateUserById(newUser, this.userSelected.id).subscribe(
          (response: User) => {
            console.log(response);
            this.getUsers();
            this.formOpen = false;
            this.userForm.reset();
            this.editForm = false;
            this.selectedFileName = "";
            this.selectedFile = null;
            this.createNotification('success', 'Utilisateur modifié avec succès', '');
          },
          (error: HttpErrorResponse) => {
            this.createNotification('error', 'Erreur', '');
          }
        );
      }
    }
  }
  public onDeleteUser(user: User): void {
    this.userService.deleteUser(user.id).subscribe(
      (response: void) => {
        console.log(response);
        this.getUsers();
        this.createNotification('info', 'Utilisateur supprimé avec succès', '');
      },
      (error: HttpErrorResponse) => {
        this.createNotification('error', 'Erreur', '');
      }
    );
  }
  public onOpenModal(user: User, mode: string): void {
    const container = document.getElementById('main-container');
    const button = document.createElement('button');
    button.type = 'button';
    button.style.display = 'none';
    button.setAttribute('data-toggle', 'modal');
    if (mode === 'delete') {
      this.deleteUser = user;
      button.setAttribute('data-target', '#deleteUserModal');
    }
    container?.appendChild(button);
    button.click();
  }
  openForm() {
    this.scrollToAddForm();
    this.formOpen = true;
    this.editForm = false;
  }
  onCancel(): void {
    this.userForm.reset();
    this.formOpen = false;
    this.selectedFileName = "";
  }
  onCancelEdit(): void {
    this.userForm.reset();
    this.formOpen = false;
    this.editForm = false;
  }
  onChangeForm(user: User) {
    this.scrollToUpdateForm();
    this.formOpen = false;
    this.editForm = true;
    if (user && user.id) {
      // this.selectedFileName = user.image;
      this.userForm.setValue({
        utilisateur: user.utilisateur,
        email: user.email,
        image: user.image,
        telephone: user.telephone,
        motdepasse: user.motdepasse
      });
    }

    this.userSelected = user;
  }
  onDelete() {
    this.deleted = true;
  }
  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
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

  createNotification(type: string, message: string, title: string): void {
    this.notification.create(
      type,
      title,
      message
    );
  }
}
