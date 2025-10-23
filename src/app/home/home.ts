import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { MatIcon } from "@angular/material/icon";
import { CommonModule } from '@angular/common';

interface Stat {
  icon: string;
  value: string;
  label: string;
}

@Component({
  selector: 'app-home',
  imports: [Navbar, MatIcon, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
stats: Stat[] = [
    {
      icon: 'users',
      value: '50,000+',
      label: 'Active Learners'
    },
    {
      icon: 'book',
      value: '1,200+',
      label: 'Quality Courses'
    },
    {
      icon: 'award',
      value: '95%',
      label: 'Success Rate'
    },
    {
      icon: 'globe',
      value: '120+',
      label: 'Countries Reached'
    }
  ];
}

