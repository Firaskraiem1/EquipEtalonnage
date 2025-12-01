import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from './services/user.service';
import { HttpErrorResponse } from '@angular/common/http';
import { User } from './interfaces/user';
import { CommunicationService } from './services/communication.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  // constructor(private router: Router) { }
  title = 'frontend';
  index: boolean = true;
  email?: string;
  motdepasse?: string;
  passwordVisible: boolean = false;
  loginForm: FormGroup;
  isLoggedIn: boolean = false;
  constructor(private fb: FormBuilder, private userService: UserService, private commuincationService: CommunicationService, private notification: NzNotificationService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      motdepasse: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    this.isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (this.isLoggedIn) {
      this.router.navigate(['/menu/dashboard'])
    }
  }
  scrollToForm() {
    const formSection = document.getElementById('formConnect');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  scrollToProduits() {
    const produitSection = document.getElementById('produits');
    if (produitSection) {
      produitSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  scrollToAbout() {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  scrollToContact() {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  navigateToHome() {
    localStorage.setItem('isLoggedIn', 'true');
    this.index = false;
    this.router.navigate(['/menu/dashboard']);
  }
  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }
  login() {
    this.email = this.loginForm.value.email;
    this.motdepasse = this.loginForm.value.motdepasse;
    if (this.email != null && this.motdepasse != null) {
      this.userService.login(this.email, this.motdepasse).subscribe(
        (response: any) => {
          console.log('Login successful:', response.message);
          if (this.email != null) {
            this.userService.getUserConnected(this.email).subscribe((user: User) => {
              // this.commuincationService.setUser(user);
              localStorage.setItem('user', JSON.stringify(user));
              this.navigateToHome();
              this.createNotification('success', 'Bienvenue!', 'Connexion avec succès');
            });
          }
        },
        (error: HttpErrorResponse) => {
          // console.error('Login failed:', error);
          // if (error.status === 401 && error.error && typeof error.error === 'object') {
          //   console.error('Error message:', error.error.error);
          //   this.createNotification('error', 'Email ou mot de passe incorrect', 'erreur');
          // } else {
          //   this.createNotification('error', 'Email ou mot de passe incorrect', 'erreur');
          // }
          // Handle other potential errors
          this.createNotification('error', 'Email ou mot de passe incorrect', 'erreur');
        }
      );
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
