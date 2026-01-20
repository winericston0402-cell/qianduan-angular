import { FourComponent } from './pages/four/four.component';
import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { FirstComponent } from './pages/first/first.component';
import { SecondComponent } from './pages/second/second.component';
import { ThirdComponent } from './pages/third/third.component';
import { FiveComponent } from './pages/five/five.component';
import { SixComponent } from './pages/six/six.component';

export const routes: Routes = [
  //path設定ur\的網址 component
  { path: 'first', component: FirstComponent ,
    children:[{path:"child1", component : SecondComponent}, ]
  },
  //{ path: 'first/:id', component: FirstComponent },
  { path: 'second', component: SecondComponent },
  { path: 'third', component: ThirdComponent },
  { path: 'four', component: FourComponent },
  { path: 'five', component: FiveComponent },
  { path: 'six', component: SixComponent },


  //重新導向設定 path 是去設定條件 redirectTo去設定府和條件 你要導向到哪個網址
  ////full是要完全府和 prefix是開頭府和
  /* { path: '', redirectTo: 'first', pathMatch: 'full' }, */

  //設定錯誤畫面的話要放最下面
  //{ path:"**",component:SecondComponent}
];
