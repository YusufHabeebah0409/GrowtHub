import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-navbar',
  imports: [MatIconModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

 openNav() {
    const panel = document.getElementById("mySidepanel");
    if (panel) {
      panel.style.width = "350px";
    }
  }

  closeNav() {
    const panel = document.getElementById("mySidepanel");
    if (panel) {
      panel.style.width = "0";
    }
  }
}
