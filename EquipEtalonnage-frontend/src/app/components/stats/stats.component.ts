import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Equipement } from 'src/app/interfaces/equipement';
import { EquipementService } from 'src/app/services/equipement.service';
import { PrestataireService } from 'src/app/services/prestataire.service';

@Component({
  selector: 'app-stats',
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css']
})
export class StatsComponent implements OnInit {
  constructor(private equipementService: EquipementService, private prestataireService: PrestataireService,) { }
  totalNumber: number = 0;
  balanceNumber: number = 0;
  caleEtalNumber: number = 0;
  comparateurNumber: number = 0;
  coupleMetreNumber: number = 0;
  equipementsDesignations: string[] = [];
  designationNumbers: { [key: string]: number } = {};
  @ViewChild('cardsContainer', { static: false }) cardsContainer!: ElementRef;
  ngOnInit(): void {
    this.getTotalNumberOfEquipments();
    this.getAllDesignations();
    this.loadDesignations();
  }

  getTotalNumberOfEquipments() {
    this.equipementService.getTotalNumberOfEquipements().subscribe((response: number) => {
      this.totalNumber = response;
    }, (error: HttpErrorResponse) => {
      alert(error.message);
    });
  }
  getAllDesignations() {
    this.prestataireService.getAllDesignations().subscribe((response: string[]) => {
      this.equipementsDesignations = response;
    });
  }
  loadDesignations() {
    this.prestataireService.getAllDesignations().subscribe((response: string[]) => {
      this.equipementsDesignations = response;
      this.loadDesignationNumbers();
    });
  }
  loadDesignationNumbers() {
    this.equipementsDesignations.forEach(designation => {
      this.equipementService.getTotalNumberOfdesignation(designation).subscribe(
        (response: number) => {
          this.designationNumbers[designation] = response;
        },
      );
    });
  }
  getValue(designation: string): number {
    return this.designationNumbers[designation] || 0;
  }
  scrollRight(): void {
    const containerWidth = this.cardsContainer.nativeElement.offsetWidth;
    this.cardsContainer.nativeElement.scrollBy({ left: containerWidth, behavior: 'smooth' });
  }
}