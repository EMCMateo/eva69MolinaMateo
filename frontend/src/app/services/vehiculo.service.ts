import { Injectable } from '@angular/core';

export interface Vehiculo {
  placa: string;
  propietario: string;
  marca: string;
  fabricacion: number;
  valor_comercial: number;
  impuesto?: number;
  codigo_revision?: string;
}

@Injectable({
  providedIn: 'root'
})
export class VehiculoService {
  private url = 'http://localhost:3000/vehiculos';

  async listar(): Promise<Vehiculo[]> {
    const res = await fetch(this.url);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error al listar');
    return data;
  }

  async crear(vehiculo: Vehiculo): Promise<Vehiculo> {
    const res = await fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(vehiculo)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error al guardar');
    return data;
  }
}