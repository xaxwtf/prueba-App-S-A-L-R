import { Component, OnInit, AfterViewInit } from '@angular/core';
import { COMPOSITION_BUFFER_MODE, FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, UserWithMail } from '../servicios/auth.service';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
 import { onAuthStateChanged } from 'firebase/auth';

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    
  ]
})
export class UsuarioComponent implements OnInit, AfterViewInit {
  unUsuario: FormGroup;
  isLoading = true;
  error: string | null = null;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.unUsuario = this.fb.group({
      nombres: [''],
      apellidos: [''],
      mail: ['']
    });
  }



async ngOnInit() {
  onAuthStateChanged(this.authService['auth'], async (user) => {
    if (user) {
      const response = await this.authService.getUserLoged();
      if (response) {
        this.unUsuario.patchValue({
          nombres: response.nombres,
          apellidos: response.apellidos,
          mail: response.mail
        });
        this.unUsuario.get('mail')?.disable();
        this.unUsuario.get('nombres')?.disable();
        this.unUsuario.get('apellidos')?.disable();
      }
    } else {
      this.error = 'No hay usuario logeado';
    }
    this.isLoading = false;
  });
}
  ngAfterViewInit() {
    // Aquí puedes interactuar con IonContent si quieres scroll, focus, etc.
  }

  cerrarSesion() {
    this.unUsuario.reset(); // limpiar formulario
    this.authService.logout().then(() => {
      this.router.navigate(['/home']);
    });
  }
}
