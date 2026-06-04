import { Component } from '@angular/core';

@Component({
  selector: 'app-card-button',
  templateUrl: './card-button.component.html',
  styleUrls: ['./card-button.component.css']
})  
export class CardButtonComponent {
  onSubscribe() {
    alert('Assinatura realizada com sucesso! no componente card-button filho');
  }
}
