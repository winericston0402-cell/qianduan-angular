import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-third',
  imports: [FormsModule],
  templateUrl: './third.component.html',
  styleUrl: './third.component.scss'
})
export class ThirdComponent {
  lev :number=1;
  atk :number=10;
  def :number=10;
  inputData!: number;

  upLev() {
    this.lev=this.lev+1;
    this.atk=this.atk+3;
    this.def=this.def+3;
  }
  reset() {
    this.lev=1;
    this.atk=10;
    this.def=10;
  }
}
