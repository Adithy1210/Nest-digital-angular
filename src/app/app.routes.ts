import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';
import { Home } from './pages/home/home';
import { Cyb } from './pages/service/cyb/cyb';
import { Cs } from './pages/service/cs/cs';
import { De } from './pages/service/de/de';
import { DevOps } from './pages/service/dev-ops/dev-ops';
import { Ipex } from './ipex/ipex';


export const routes: Routes = [
    
    {path:'',component:Home},
    {path: 'about',component:About},
    {path: 'contact',component:Contact},
    {path:'service',component:Service},
    {path:'cyb',component:Cyb},
    {path:'cs',component: Cs},
    {path:'de',component:De},
    {path:'dev-ops',component:DevOps},
    {path :'ipex',component:Ipex},
  

];
