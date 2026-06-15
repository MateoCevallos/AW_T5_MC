import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RespuestasService } from '../../services/respuestas.services';
import { IRespuesta } from '../../interfaces/irespuesta';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-insertar-respuesta',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './insertar-respuesta.html',
  styleUrls: ['./insertar-respuesta.css']
})
export class InsertarRespuesta {

  private readonly respuestasServicio = inject(RespuestasService);
  private readonly router = inject(Router);

  respuesta: IRespuesta = {
    preguntaId: 0,
    texto: '',
    esCorrecta: false,
    orden: 0,
    motivo: ''
  };

  guardar(): void {
    this.respuestasServicio.crear(this.respuesta).subscribe({
      next: () => {
        console.log('Respuesta guardada');
        this.router.navigate(['/respuestas']);
      },
      error: (err) => {
        console.log('Error al guardar respuesta', err);
      }
    });
  }
}