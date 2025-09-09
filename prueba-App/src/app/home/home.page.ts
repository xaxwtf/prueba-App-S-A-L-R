import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import {Router} from '@angular/router';
import {AuthService} from '../servicios/auth.service'
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule,Validators } from '@angular/forms';
import { StatusBar } from '@capacitor/status-bar';



@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone:true,
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule, 
    IonHeader, 
    IonContent, 
    ReactiveFormsModule,
    
  ]
})
export class HomePage {

  login:FormGroup;

  errorLogin:boolean = false;
  constructor( private route: Router, private authService: AuthService, private fb:FormBuilder) {
      this.hideStatusBar();
      this.login = this.fb.group({
      correoElectronico:['',[Validators.required, Validators.email]],
      contrasenia: ['',Validators.required],
    })
  }
  ngOnInit() {
  this.login.reset();
  }
async ValidarLogin(){
    this.errorLogin=false;
    try{
      const {correoElectronico, contrasenia} = this.login.value;
      await this.authService.login(correoElectronico, contrasenia).then((r)=>{
        this.route.navigate(['/usuario']);
      }).catch((error) => {
        this.errorLogin=true;
      });

    }
    catch(error){
      console.log("es otro error!");
      console.error('Login failed', error);
    }
  }
  redirectRegistro(){
    this.route.navigate(['/registro']);
  }
    async hideStatusBar() {
    await StatusBar.hide(); // Oculta la barra de estado
  }
  cargarUsuarioTest(){
    this.login.setValue({
      correoElectronico: 'test@test.com',
      contrasenia: 'test123'
    })
  }
   cargarUsuarioTest2(){
     this.login.setValue({
      correoElectronico: 'test2@test.com',
      contrasenia: 'test123'
    })
  }
   cargarUsuarioTest3(){
        this.login.setValue({
      correoElectronico: 'xaxwtf@gmail.com',
      contrasenia: '123456'
    })
  }



}
