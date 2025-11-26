import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-draw',
  template: `
    <h2>Tirar cartas</h2>
    <button (click)="draw()">Tirar 3 cartas</button>
    <div *ngIf="result">
      <h3>Interpretação</h3>
      <div *ngFor="let it of result.interpretations">
        <img [src]="it.card.imageUrl" alt="{{it.card.name}}" width="80" />
        <strong>{{it.card.name}}</strong>
        <p>{{it.meaning}}</p>
      </div>
    </div>
  `
})
export class DrawComponent {
  result: any;
  constructor(private api: ApiService) {}

  draw() {
    this.api.draw(3).subscribe((r: any) => this.result = r);
  }
}