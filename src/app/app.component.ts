import { JsonData } from './@interface/json-data';

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet ,RouterLinkActive, RouterLink, Router,} from '@angular/router';
import { HttpClientService } from './@services/http-client.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink,RouterLinkActive,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements JsonData {
  title = 'demo5';
  //要使用router套件 所以要先宣告一個建構式constructor 小寫router1是自己取的名稱
  constructor(
    private router1:Router,
    private httpClientService:HttpClientService
  ) {}

  name!:string;
  age?:number;
  getName(): string {
  return '';
 }
  userArray = {
    userName:'playerA',
    lev:18,
    props:[{
      propsName:'蘑菇',
      amount:5,
    },
    {
    propsName:'金幣',
    amount:15,
  }
  ]
  }


  ELEMENT_DATA = [
    { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
    { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
    { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
    { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
    { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
    { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
    { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
    { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
    { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
    { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  ];
  sortData() {
    this.ELEMENT_DATA.sort((a, b) => {
      if (a.position < b.position) {
        return -1;
      }
      if (a.position > b.position) {
        return 1;
      }
      return 0;
    });
    console.log('排序完成：', this.ELEMENT_DATA);
  }
  /* this.dataSource.data.sort(function(a,b){
    if(a.position < b.position){
      return-1;
    }
    if (a.position > b.position){
      return 1;
    }
    return 0;
  }); */


  changePage(url:string){
    this.router1.navigate([url]);
    /* this.router1.navigateByUrl('first'); */
  }
  ngOnInit(): void {
    //呼叫api的時候因為系統部會等待回應再繼續執行 所以必須是用到訂閱 sub 來等api回應內容再繼續執行
    //res 是自己取名的區域變數 用來代表api回應給你的內容
    // app.component.ts 第 28 行改成：
/* this.httpClientService.getApi("https://api.freeapi.app/api/v1/public/randomusers")
  .subscribe((res) => {
    console.log(res);
  }); */
  this.httpClientService.getApi("https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-9CC08DAD-FD13-4AE0-8937-306D251CE6C0")
  .subscribe((res) => {
    console.log(res);
  });
  }


}
