import { Component, OnInit } from '@angular/core';
import { Chart } from 'angular-highcharts';
import * as Highcharts from 'highcharts';
import { EquipementService } from 'src/app/services/equipement.service';
import { PrestataireService } from 'src/app/services/prestataire.service';

@Component({
  selector: 'app-cercle-charts',
  templateUrl: './cercle-charts.component.html',
  styleUrls: ['./cercle-charts.component.css']
})
export class CercleChartsComponent implements OnInit {
  chart!: Chart;
  equipementsEtalonnes: string[] = [];
  equipementsNonEtalonnes: string[] = [];
  equipements: string[] = [];
  constructor(private prestataireService: PrestataireService) {
  }
  ngOnInit(): void {
    this.getListOfEquipementsEtalonnées();
  }
  getListOfEquipementsEtalonnées() {
    this.prestataireService.getListOfEquipementsEtalonnées().subscribe((response: string[]) => {
      this.equipementsEtalonnes = response;
      this.getListOfEquipementsNonEtalonnes().then(nonEtalonnes => {

        this.equipementsNonEtalonnes = nonEtalonnes;
        this.initChart();// Utilisez les équipements non étalonnés ici
      });
    });
  }

  getListOfEquipementsNonEtalonnes(): Promise<string[]> {
    return new Promise((resolve, reject) => {
      this.prestataireService.getAllDesignations().subscribe(
        (response: string[]) => {
          this.equipements = response;
          const equipementsNonEtalonnes = this.equipements.filter(equip => !this.equipementsEtalonnes.includes(equip));
          resolve(equipementsNonEtalonnes);
        },
        error => reject(error)
      );
    });
  }

  initChart() {
    this.chart = new Chart(<any>{
      chart: {
        type: 'pie',
        backgroundColor: '#f8f8f8'
      },
      title: {
        text: 'Etats des équipements'
      },
      plotOptions: {
        pie: {
          innerSize: '50%',
          dataLabels: {
            enabled: false
          }
        }
      },
      credits: {
        enabled: false // Disable credits
      },
      series: [{
        name: 'Equipements',
        data: [
          { name: 'Etalonnés', y: this.equipementsEtalonnes.length, color: '#91d8d0' },
          { name: 'Non étalonnés', y: this.equipementsNonEtalonnes.length, color: '#f7c243' }
        ]
      }]
    });
  }
}
