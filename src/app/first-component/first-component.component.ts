import { Component } from '@angular/core';

@Component({
  selector: 'app-first-component',
  imports: [],
  templateUrl: './first-component.component.html',
  styleUrl: './first-component.component.scss'
})
export class FirstComponentComponent {

  title = "Hello Firt Component";
  arr = [10,20,30,40];
  natureImage = "nature.jpg"

  col = "red";
  cols ="color:blue;background-color:yellow;text-decoration:underline";

  class = "c1";
  MultipleClass="c1 c2 c3";
  MultipleClassObject={
    "c1":true,
    "c2":true,
    "c3":false
  }
}
