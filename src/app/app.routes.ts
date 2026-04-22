import { Routes } from '@angular/router';
import { InputSignalComponent } from './input-signal/input-signal.component';
import { OutputSignalComponent } from './output-signal/output-signal.component';

export const routes: Routes = [
  { path: 'input-signal', component: InputSignalComponent },
  { path: 'output-signal', component: OutputSignalComponent },
  { path: '', redirectTo: 'input-signal', pathMatch: 'full' },
  { path: '**', redirectTo: 'input-signal' }
];