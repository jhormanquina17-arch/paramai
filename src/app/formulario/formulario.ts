import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule,FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  nuevomedico={
    nombre:''
  }
  constructor(private http: HttpClient){}

  guardarmedico(){
    this.http.post("https://pghrprnrnmeayjnqpeil.supabase.co/rest/v1/medico",
      this.nuevomedico,
      {
        headers:{
          Authorization:'Bearer sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          apikey:'sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          'Content-Type':'application/json',

        }
      }
    ).subscribe({
      next:(respuesta)=>{
        alert("medico guardado"+respuesta)
      }
    })
  }
}
