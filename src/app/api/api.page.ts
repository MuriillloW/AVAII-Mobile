import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonAvatar, IonItem,IonLabel, IonInput} from '@ionic/angular/standalone';
import { NavController } from '@ionic/angular/standalone';


@Component({
  selector: 'app-api',
  templateUrl: './api.page.html',
  styleUrls: ['./api.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonAvatar, IonItem, IonLabel, IonInput]
})
export class ApiPage implements OnInit {
  cep: string = '';
  dados: any = null;
  errorMessage: string = '';

  constructor( private navCRTL : NavController ) { }

  resetResponse() {
    this.dados = null;
    this.errorMessage = '';
  }

  async consultarCep() {
    this.resetResponse(); // Reseta a resposta antes de consultar
  
    if (!this.cep) {
      this.errorMessage = 'Por favor, digite um CEP válido.';
      return;
    }
  
    try {
      const response = await fetch(`https://viacep.com.br/ws/${this.cep}/json/`);
      if (!response.ok) {
        throw new Error('CEP não encontrado.');
      }
      this.dados = await response.json();
    } catch (error: any) {  // use any para o tipo de error
      this.errorMessage = error instanceof Error ? error.message : 'Erro desconhecido.';
    }
  }



  showPageHome(){
    this.navCRTL.navigateRoot('home');
  }

  showPageCard(){
    this.navCRTL.navigateRoot('card');
  }

  ngOnInit() {
  }

}
