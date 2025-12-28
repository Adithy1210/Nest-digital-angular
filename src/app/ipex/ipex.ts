import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';


@Component({
  selector: 'app-ipex',
  imports: [CommonModule],
  templateUrl: './ipex.html',
  styleUrl: './ipex.css',
})
export class Ipex {
     cards=[
      {
        name:'adi',
        email:'acd@gmail.com',
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrRPsftsy-8-PjWHDTvodACtfofOym1erw_FRksbJIWlosGbx3l_gsiPmNC-nKJXsS0xO_YmpH-AxXjQnAGZ0muGh8URfoIDAsKho3zrBe6g&s=10'
      },
      {
        name:'uma',
        email:'XXXXXXXXXXXXX',
        image:'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'
      }
     ]
  
  }


