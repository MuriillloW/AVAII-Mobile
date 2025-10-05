import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonAvatar} from '@ionic/angular/standalone';
import { NavController } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton,IonAvatar],
})
export class HomePage {
  constructor( private navCTRL : NavController) {}

  showPageCard(){
    this.navCTRL.navigateRoot('card');
  }

  showPageAPI(){
    this.navCTRL.navigateRoot('api');
  }

}
