import { Routes } from '@angular/router';
import { Preguntas } from './preguntas/preguntas';
import { InsertarPregunta } from './preguntas/insertar-pregunta/insertar-pregunta';
import { EditarPregunta } from './preguntas/editar-pregunta/editar-pregunta';
import { EliminarPregunta } from './preguntas/eliminar-pregunta/eliminar-pregunta';

import { Respuestas } from './respuestas/respuestas';
import { InsertarRespuesta } from './respuestas/insertar-respuesta/insertar-respuesta';

export const routes: Routes = [

  // 🟢 PREGUNTAS
  {
    path: '',
    component: Preguntas,
    pathMatch: 'full'
  },
  {
    path: 'insertar',
    component: InsertarPregunta
  },
  {
    path: 'editar',
    component: EditarPregunta
  },
  {
    path: 'eliminar',
    component: EliminarPregunta
  },

  // 🟢 RESPUESTAS
  {
    path: 'respuestas',
    component: Respuestas
  },
  {
    path: 'insertar-respuesta',
    component: InsertarRespuesta
  }

];