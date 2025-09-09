import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule,Validators } from '@angular/forms';
import { noNumbersValidator, passwordsMatchValidator } from '../Validators/Validators';
import { Router } from '@angular/router';
import {AuthService} from '../servicios/auth.service'





@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss'],
  imports: [
    FormsModule, 
    IonHeader, 
    IonContent, 
    ReactiveFormsModule
  ],
})
export class RegistroComponent  implements OnInit {
  errorNombre:boolean= false;
  errorApellido:boolean=false;
  errorMail:boolean=false;
  errorContrasenias:boolean=false;
  
  registro:FormGroup;

  constructor(private router:Router, private fb:FormBuilder, private authService:AuthService) { 
    this.registro = this.fb.group({
      nombre: ['', [Validators.required, noNumbersValidator, Validators.minLength(2) ]],
      apellido: ['', [Validators.required, noNumbersValidator, Validators.minLength(2)]],
      correoElectronico:['',[Validators.required, Validators.email]],
      contrasenia: ['',Validators.required],
      contraseniaConf:['',Validators.required]
    },
    { validators: passwordsMatchValidator('contrasenia', 'contraseniaConf') }
  );
  }
  
  ngOnInit() {}
async registrarUsuario() {
  const { correoElectronico, contrasenia, nombre, apellido } = this.registro.value;

  try {
    const r = await this.authService.register(correoElectronico, contrasenia, nombre, apellido);
    if (r == null) {
      console.log("No se ha registrado el usuario");
    } else {
      console.log("Usuario registrado con éxito");
      this.router.navigate(['/home']);
    }
  } catch (error) {
    console.error("Error al registrar usuario:", error);
  }
}
 

  redirectLogin(){
    this.registro.reset();
    this.router.navigate(['/home']);
  }
  cargarUnUsuario(){
    this.registro.setValue({
      nombre: "Sergio Ariel",
      apellido: "Limachi Ramos",
      correoElectronico: "xaxwtf@gmail.com",
      contrasenia: "123456",
      contraseniaConf: "123456",
    })
  }
}
