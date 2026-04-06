import { Component } from '@angular/core';
import { NewComponentComponent } from '../new-component/new-component.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-page',
  imports: [NewComponentComponent],
  templateUrl: './new-page.component.html',
  styleUrl: './new-page.component.css'
})
export class NewPageComponent {
  constructor(public router: Router){

  }
  title: string = 'Counter Demo';
 counter: number = 0;


 countUp(): void {
   this.counter++;
   this.title = 'Counter Demo ++'
   console.log(this.counter);
 }

 countDown(): void {
   if (this.counter > 0) {
     this.counter--;
     this.title = 'Counter Demo --'
     console.log(this.counter);
   }
 }

 resetCounter(): void {
   this.counter = 0;
   this.title = 'Counter Demo'
   console.log(this.counter);
 }

 get counterArray(): number[] {
  return Array.from({ length: this.counter }, (_, i) => i + 1);
}
secondPage(){

  this.router.navigateByUrl('/secondPage');

}

thirdPage(){

  this.router.navigateByUrl('/thirdPage');

}

}
