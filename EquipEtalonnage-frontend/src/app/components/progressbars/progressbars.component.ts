import { Component } from '@angular/core';
import { Chart } from 'angular-highcharts';
import * as Highcharts from 'highcharts';

@Component({
  selector: 'app-progressbars',
  templateUrl: './progressbars.component.html',
  styleUrls: ['./progressbars.component.css']
})
export class ProgressbarsComponent {
  chart: Chart;

  constructor() {
    this.chart = new Chart(<Highcharts.Options>{
      chart: {
        type: 'bar',
        backgroundColor: '#f8f8f8',
        height: 300,
      },
      title: {
        text: 'Suivi des étalonnages'
      },
      xAxis: {
        categories: ['Faits', 'A venir', 'En retard'],
        title: {
          text: null
        }
      },
      yAxis: {
        min: 0,
        title: {
          text: null,
          align: 'high'
        },
        labels: {
          overflow: 'justify'
        }
      },
      plotOptions: {
        bar: {
          dataLabels: {
            enabled: true
          }
        }
      },
      legend: {
        enabled: false
      },
      credits: {
        enabled: false
      },
      series: [{
        name: 'Etats',
        type: 'bar',
        data: [
          { y: 30, color: '#91d8d0' },
          { y: 29, color: '#f7c243' },
          { y: 18, color: '#f56a6a' }
        ]
      }]
    });
  }
}