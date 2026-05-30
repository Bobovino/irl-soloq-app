export type Intensidad = 'chill' | 'casual' | 'competitive';

export type EstadoCola =
  | 'idle'
  | 'buscando'
  | 'propuesta_recibida'
  | 'propuesta_fallback'
  | 'aceptada'
  | 'en_camino'
  | 'iniciada';

export interface PropuestaPartida {
  id: string;
  actividad: string;
  lugar: string;
  duracionMinutos: number;
  intensidad: Intensidad;
  esFallback: boolean;
  intensidadOriginal?: Intensidad;
  participantes: ParticipanteResumen[];
}

export interface ParticipanteResumen {
  id: string;
  nombrePila: string;
  fiabilidad: IndicadorFiabilidad | null;
  distanciaMetros: number;
}

export type IndicadorFiabilidad = 'fiable' | 'suele_llegar_a_tiempo' | 'participante_consistente';
