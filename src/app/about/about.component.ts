import { Component, inject } from '@angular/core';
import { App } from '../app';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  router = inject(Router)
  closeModal(){
    this.router.navigate(["/home"])
  }

}
