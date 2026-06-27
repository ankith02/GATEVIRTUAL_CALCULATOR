import { Component } from '@angular/core';
import { GateCalculatorComponent }
from './gate-calculator/gate-calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GateCalculatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}