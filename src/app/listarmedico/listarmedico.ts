import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

interface medico{
  id:string,
  nombre:string
}
@Component({
  selector: 'app-listarmedico',
  imports: [CommonModule],
  templateUrl: './listarmedico.html',
  styleUrl: './listarmedico.css',
})
export class Listarmedico {
  medicos:medico[]=[]
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef){}

  ngOnInit(){
    this.traermedicos()
  }
  traermedicos(){
    this.http.get<medico[]>('https://pghrprnrnmeayjnqpeil.supabase.co/rest/v1/medico',{
       headers:{
          Authorization:'Bearer sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          apikey:'sb_publishable_rp8sf9fr5ppwIRoN9_rGKw_-Z2aBM53',
          'Content-Type':'application/json',

        }
    }).subscribe(
      {next:(respuesta)=>{
        console.log(respuesta);
        if(respuesta.length>0){
          this.medicos=respuesta
        }
        this.cdr.detectChanges();
      }}
    )
  }
}
