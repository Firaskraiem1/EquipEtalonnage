import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Chart } from 'angular-highcharts';
import { EquipementService } from 'src/app/services/equipement.service';

@Component({
  selector: 'app-histogram',
  templateUrl: './histogram.component.html',
  styleUrls: ['./histogram.component.css']
})
export class HistogramComponent implements OnInit {

  chart!: Chart;
  listOfEmplacements: string[] = [];
  numberOfEquipements: number[] = [];
  private responsesReceived = 0;

  constructor(private equipementService: EquipementService) { }

  ngOnInit(): void {
    this.getListOfEmplacements();
  }

  getListOfEmplacements() {
    this.equipementService.getListOfEmplacements().subscribe((response: string[]) => {
      this.listOfEmplacements = response;
      this.numberOfEquipements = new Array(this.listOfEmplacements.length).fill(0);
      for (let i = 0; i < this.listOfEmplacements.length; i++) {
        const emplacement: string = this.listOfEmplacements[i];
        this.equipementService.getTotalNumberIn(emplacement).subscribe((response: number) => {
          this.numberOfEquipements[i] = response;
          this.responsesReceived++;
          if (this.responsesReceived === this.listOfEmplacements.length) {
            this.initChart();
          }
        });
      }
    });
  }

  initChart() {
    this.chart = new Chart({
      chart: {
        type: 'column',
        backgroundColor: '#f8f8f8'
      },
      title: {
        text: 'Equipement par emplacement'
      },
      xAxis: {
        categories: this.listOfEmplacements,
        title: {
          text: 'Emplacement'
        }
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Equipement'
        }
      },
      credits: {
        enabled: false
      },
      series: [{
        type: 'column',
        name: 'Data',
        data: this.numberOfEquipements
      }]
    });
  }
}
