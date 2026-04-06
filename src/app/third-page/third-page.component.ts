import { Component } from '@angular/core';
import {Router} from '@angular/router';
import { SecondComponentComponent } from '../second-component/second-component.component';
import { NewComponentComponent } from "../new-component/new-component.component";

@Component({
  selector: 'app-third-page',
  imports: [SecondComponentComponent, NewComponentComponent],
  templateUrl: './third-page.component.html',
  styleUrl: './third-page.component.css'
})
export class ThirdPageComponent {
  constructor(public router:Router){

  }

  mainPage(){
    this.router.navigateByUrl('')
  }

  secondPage(){
    this.router.navigateByUrl('/secondPage')
  }

}
