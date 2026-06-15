import { Component, inject, OnInit } from '@angular/core';
import { RespuestasService } from '../services/respuestas.services';
import { IRespuesta } from '../interfaces/irespuesta';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-respuestas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './respuestas.html',
  styleUrls: ['./respuestas.css']
})
export class Respuestas implements OnInit {

  lista: IRespuesta[] = [];

  private readonly respuestasServicio = inject(RespuestasService);

  ngOnInit(): void {
    this.respuestasServicio.todos().subscribe({
      next: (data) => {
        this.lista = data;
        console.log(this.lista);
      },
      error: (err) => {
        console.log('Error cargando respuestas', err);
      }
    });
  }
}