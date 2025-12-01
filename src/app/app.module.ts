import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { NzCardModule } from 'ng-zorro-antd/card';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MenuComponent } from './components/menu/menu.component';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { StatsComponent } from './components/stats/stats.component';
import { ChartModule } from 'angular-highcharts';
import { HistogramComponent } from './components/histogram/histogram.component';
import { CercleChartsComponent } from './components/cercle-charts/cercle-charts.component';
import { ProgressbarsComponent } from './components/progressbars/progressbars.component';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { EquipementComponent } from './components/equipement/equipement.component';
import { PrestataireComponent } from './components/prestataire/prestataire.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzUploadModule } from 'ng-zorro-antd/upload';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserComponent } from './components/user/user.component';

registerLocaleData(en);

@NgModule({
  declarations: [
    AppComponent,
    MenuComponent,
    StatsComponent,
    HistogramComponent,
    CercleChartsComponent,
    ProgressbarsComponent,
    PrestataireComponent,
    DashboardComponent,
    EquipementComponent,
    UserComponent,
  ],
  imports: [
    MatInputModule,
    MatFormFieldModule,
    NzEmptyModule,
    NzTableModule,
    NzButtonModule,
    NzIconModule,
    NzFormModule,
    NzInputModule,
    NzSelectModule,
    NzPaginationModule,
    NzLayoutModule,
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    NzCardModule,
    ChartModule,
    NzAvatarModule,
    ReactiveFormsModule,
    NzUploadModule,
    NzDatePickerModule,
    MatButtonModule,
    MatToolbarModule
  ],
  providers: [
    { provide: NZ_I18N, useValue: en_US }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
