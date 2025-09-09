import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash-scream',
  templateUrl: './splash-scream.component.html',
  styleUrls: ['./splash-scream.component.scss'],
})
export class SplashScreamComponent  implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
    setTimeout(() => {
      this.router.navigate(['/home']); // Redirige a "/home" después de 3 segundos
    }, 5000);
  }

}
