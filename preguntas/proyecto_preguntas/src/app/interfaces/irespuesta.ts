export interface IRespuesta {
    id?: number;
    preguntaId: number;
    texto: string;
    esCorrecta: boolean;
    orden: number;
    motivo?: string;
}