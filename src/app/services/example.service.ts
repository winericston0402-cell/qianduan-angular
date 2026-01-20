import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
//上面這區塊 是用來告訴系統這支檔案室大家共用的
//因為上面的專案 在我的專案一開始執行的時候就會把這隻檔案執行放在後台
export class ExampleService {
  userInfo: any;
  [x: string]: any;

  sendData!: string;
  constructor() { }


}
