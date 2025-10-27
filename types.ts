export type Theme = 'light' | 'dark';

export interface Concurso {
  numeroConcurso: string;
  nomeConcurso: string;
  valorAposta?: number;
}

export interface Aposta {
  id: string; // e.g., `${concursoId}-${index}`
  concursoId: string;
  numeros: string[]; // Array of 6 numbers as strings, e.g., ["01", "05", "10", "23", "45", "50"]
}

export interface Participante {
  id: string; // e.g., `${concursoId}-${nome}-${timestamp}`
  concursoId: string;
  nome: string;
}

export interface Cota {
    nome: string;
    quantidade: number;
}

export interface ResultadoConferencia {
    sena: number;
    quina: number;
    quadra: number;
    terno: number;
    jogosPremiados: (Aposta & { acertos: number })[];
}

export interface DataContextType {
  concursos: Concurso[];
  addConcurso: (concurso: Omit<Concurso, 'valorAposta'> & { valorAposta?: number }) => void;
  getConcursoById: (id: string) => Concurso | undefined;
  updateConcurso: (id: string, updatedConcurso: Partial<Concurso>) => void;
  deleteConcurso: (id: string) => void;

  participantes: Participante[];
  addParticipante: (participante: Omit<Participante, 'id'>) => void;
  deleteParticipante: (id: string) => void;
  getParticipantesByConcurso: (concursoId: string) => Participante[];

  apostas: Aposta[];
  addAposta: (aposta: Omit<Aposta, 'id'>) => Aposta;
  addApostasBatch: (apostas: Omit<Aposta, 'id'>[]) => void;
  deleteAposta: (id: string) => void;
  getApostasByConcurso: (concursoId: string) => Aposta[];
}
