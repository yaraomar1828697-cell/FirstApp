import { Routes } from '@angular/router';
import { NewPageComponent } from './new-page/new-page.component';
import { SecondPageComponent } from './second-page/second-page.component';
import { ThirdPageComponent } from './third-page/third-page.component';

export const routes: Routes = [
    {path:'', component: NewPageComponent},
    {path:'secondPage', component: SecondPageComponent},
    {path:'thirdPage', component: ThirdPageComponent},
];
