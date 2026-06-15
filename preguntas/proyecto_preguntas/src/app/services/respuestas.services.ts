import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { IRespuesta } from '../interfaces/irespuesta';

@Service()
export class RespuestasService {

  private readonly http = inject(HttpClient);

  ruta: string = "https://localhost:44304/api/respuestasapi";

  todos(): Observable<IRespuesta[]> {
    return this.http.get<IRespuesta[]>(this.ruta);
  }

  crear(respuesta: IRespuesta): Observable<IRespuesta> {
    return this.http.post<IRespuesta>(this.ruta, respuesta);
  }
}