import { Component, OnInit } from '@angular/core';
import { ExampleService } from '../../services/example.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
@Component({
  selector: 'app-second',
  standalone: true,
  templateUrl:'./second.component.html',
  imports: [FormsModule,MatFormFieldModule, MatSelectModule]
})
export class SecondComponent  {
  selected="";
  selectData="";
  inputData ='';
  userInfo: any;

  constructor(
    private router2 : Router,
    private exampleService:ExampleService
  ){}

  //用來傳遞頁面跟切換頁面
  sendData(){
    //this.exampleService.sendData = "allen";
    //this.router2.navigateByUrl('first');
  }
  ngOnInit(): void {
  }
  restData(){
    console.log(this.exampleService.sendData);

  }
  ///interface perosn{


  ///interface jsonData:{}
}
