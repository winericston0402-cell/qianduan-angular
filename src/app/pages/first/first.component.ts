import { ExampleService } from './../../services/example.service';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { SecondComponent } from '../second/second.component';

@Component({
  selector: 'app-first',
  standalone: true,
  imports: [FormsModule, RouterOutlet,SecondComponent], // 2. 註冊它
  templateUrl: './first.component.html',
     /* <h2>頁面 A </h2>
    <div>
      名稱：<input [(ngModel)]="name" placeholder="輸入名稱"><br>
      Email：<input [(ngModel)]="email" placeholder="輸入Email"><br>
      地址：<input [(ngModel)]="address" placeholder="輸入地址">
    </div>

    <app-child
      [dataName]="name"
      [dataEmail]="email"
      [dataAddress]="address">
    </app-child>  */

})
export class FirstComponent {

  testData = 123;
  inputData ="";
  constructor(private activatedRoute:ActivatedRoute,
  private exampleService:ExampleService
  ){}

  ngOnInit(): void{

    console.log(this.exampleService.sendData);

    /* console.log(this.activatedRoute.snapshot.paramMap.get('id'));
    //queryParamMap是用網址帶值
    console.log(this.activatedRoute.snapshot.queryParamMap.get('id')); */

  switch (this.testData<200) {
    case true:
      console.log("小於");
      break;

    default:
      console.log("大於");
      break;
  }
  }

  sendInputData(){
    this.exampleService.sendData = this.inputData;
  }

  name: string = '';
  email: string = '';
  address: string = '';



}
