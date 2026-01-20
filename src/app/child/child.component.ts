import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  template: `
    <div style="background-color: #eee; padding: 15px; margin-top: 20px;">
      <h3>頁面 B </h3>
      <p>使用者名稱：{{ dataName }}</p>
      <p>使用者Email：{{ dataEmail }}</p>
      <p>使用者地址：{{ dataAddress }}</p>
    </div>
  `
})
export class ChildComponent {

  @Input() dataName: string = '';
  @Input() dataEmail: string = '';
  @Input() dataAddress: string = '';
}
