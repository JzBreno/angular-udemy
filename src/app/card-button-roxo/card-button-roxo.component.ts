import { Component } from '@angular/core';

@Component({
  selector: 'app-card-button-roxo',
  templateUrl: './card-button-roxo.component.html',
  styleUrls: ['./card-button-roxo.component.css']
})
export class CardButtonRoxoComponent {
  onClick() {
    alert('Plano Plus assinado! dentro do card-button-roxo');
  }
}
