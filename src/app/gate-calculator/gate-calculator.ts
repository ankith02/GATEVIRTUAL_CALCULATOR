import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-gate-calculator',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './gate-calculator.html',
  styleUrls: ['./gate-calculator.css']
})
export class GateCalculatorComponent {

  expression = '';
  result = '0';
  angleMode = 'deg';

  memory = 0;

  // =========================
  // BASIC
  // =========================

  append(value: string): void {
    this.expression += value;
  }

  clear(): void {
    this.expression = '';
    this.result = '0';
  }

  backspace(): void {
    this.expression = this.expression.slice(0, -1);
  }


  mc(): void {
    this.memory = 0;
  }

  mr(): void {
    this.expression += this.memory.toString();
  }

  ms(): void {
    this.memory = Number(this.result);
  }

  mPlus(): void {
    this.memory += Number(this.result);
  }

  mMinus(): void {
    this.memory -= Number(this.result);
  }

  // =========================
  // MOD
  // =========================

  mod(): void {
    this.expression += '%';
  }

  // =========================
  // POWER MODE
  // =========================

  powerMode(): void {
    this.expression += '**';
  }

  // =========================
  // SCIENTIFIC FUNCTIONS
  // =========================

  applyFunction(func: string): void {

    try {

      const value = Number(
        this.result !== '0'
          ? this.result
          : this.expression || '0'
      );

      switch (func) {

        // TRIGONOMETRY

        case 'sin':
          this.result = this.trig(Math.sin, value);
          break;

        case 'cos':
          this.result = this.trig(Math.cos, value);
          break;

        case 'tan':
          this.result = this.trig(Math.tan, value);
          break;

        // INVERSE TRIG

        case 'asin':
          this.result = this.inverseTrig(Math.asin(value));
          break;

        case 'acos':
          this.result = this.inverseTrig(Math.acos(value));
          break;

        case 'atan':
          this.result = this.inverseTrig(Math.atan(value));
          break;

        // HYPERBOLIC

        case 'sinh':
          this.result = Math.sinh(value).toString();
          break;

        case 'cosh':
          this.result = Math.cosh(value).toString();
          break;

        case 'tanh':
          this.result = Math.tanh(value).toString();
          break;

        // INVERSE HYPERBOLIC

        case 'asinh':
          this.result = Math.asinh(value).toString();
          break;

        case 'acosh':
          this.result = Math.acosh(value).toString();
          break;

        case 'atanh':
          this.result = Math.atanh(value).toString();
          break;

        // LOGS

        case 'log':
          this.result = Math.log10(value).toString();
          break;

        case 'log2':
          this.result = Math.log2(value).toString();
          break;

        case 'ln':
          this.result = Math.log(value).toString();
          break;

        // EXP

        case 'exp':
          this.result = Math.exp(value).toString();
          break;

        // ROOTS

        case 'sqrt':
          this.result = Math.sqrt(value).toString();
          break;

        case 'cbrt':
          this.result = Math.cbrt(value).toString();
          break;

        // POWERS

        case 'square':
          this.result = Math.pow(value, 2).toString();
          break;

        case 'cube':
          this.result = Math.pow(value, 3).toString();
          break;

        // ABS

        case 'abs':
          this.result = Math.abs(value).toString();
          break;

        // RECIPROCAL

        case 'inverse':
          this.result = (1 / value).toString();
          break;

        // FACTORIAL

        case 'fact':
          this.result = this.factorial(value).toString();
          break;

        // CONSTANTS

        case 'pi':
          this.result = Math.PI.toString();
          break;

        case 'e':
          this.result = Math.E.toString();
          break;

        // PERCENT

        case 'percent':
          this.result = (value / 100).toString();
          break;

        // NEGATIVE

        case 'negate':
          this.result = (-value).toString();
          break;
      }

      this.expression = this.result;

    } catch {
      this.result = 'Error';
    }
  }

  // =========================
  // CALCULATE
  // =========================

  calculate(): void {

    try {

      let exp = this.expression;

      exp = exp
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, Math.PI.toString());

      const answer = eval(exp);

      this.result = answer.toString();

      this.expression = this.result;

    } catch {
      this.result = 'Error';
    }
  }

  // =========================
  // HELPERS
  // =========================

  private trig(
    fn: (n: number) => number,
    value: number
  ): string {

    if (this.angleMode === 'deg') {
      value = value * Math.PI / 180;
    }

    return fn(value).toString();
  }

  private inverseTrig(value: number): string {

    if (this.angleMode === 'deg') {
      value = value * 180 / Math.PI;
    }

    return value.toString();
  }

  private factorial(n: number): number {

    if (n < 0) {
      return NaN;
    }

    if (n === 0 || n === 1) {
      return 1;
    }

    let result = 1;

    for (let i = 2; i <= Math.floor(n); i++) {
      result *= i;
    }

    return result;
  }
}