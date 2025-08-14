import { Component } from '@angular/core';

@Component({
  selector: 'app-second-component',
  imports: [],
  templateUrl: './second-component.component.html',
  styleUrl: './second-component.component.scss'
})
export class SecondComponentComponent {

  emp = {
    id : 101 ,
    name : "Naushad",
    salary : 50000 ,
  }

  employees = [
    {
    id : 201 ,
    name : "Shivam",
    salary : 50000 ,
    },
    {
    id : 101 ,
    name : "Shubham",
    salary : 50000 ,
    },
        {
    id : 101 ,
    name : "Rohit",
    salary : 50000 ,
    }
    
  ]
  myImage = "nature.jpg"
  color="red";
  mixStyle="c1 c2 c3";
  mixStyles = {
    "c1" : true,
    "c2" : true,
    "c3" : false

  }
}
