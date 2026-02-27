import { Especialidades } from "../types/especialidades";
export interface Medico {
  id: number;
  nome: string;
  crm: string;
  especialidade: Especialidades;
  ativo: boolean;
}