import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-third-component',
  imports: [FormsModule,CommonModule],
  templateUrl: './third-component.component.html',
  styleUrl: './third-component.component.scss'
})

export class ThirdComponentComponent {
  txt:any;
  txtcolor:any;
  arrObject = [
    {
      "id": 101,
      "name": "John",
      "salary":5000
    },
    {
      "id": 102,
      "name": "Smith",
      "salary":5000
    },
    {
      "id": 103,
      "name": "Dev",
      "salary":5000
    }
  ]
  fun(c:any){
    this.txtcolor=c;
  }
}
