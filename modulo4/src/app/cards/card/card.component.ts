import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {
  tipo = "Simples";
  preco = 1050.00;

  plano = {
    tipo : "Plano Simples no objeto",
    preco : 1050.00 ,
    detalhes : {
      descricao : "Descrição do plano Simples no objeto",
      beneficios : ["Benefício 1", "Benefício 2", "Benefício 3"]
    }
  }




  getFullPrice(): string{
    return `R$ ${this.preco.toFixed(2)}`;
  }

  onSubscribe() {
    alert('Assinatura realizada com sucesso!');
  }
}
