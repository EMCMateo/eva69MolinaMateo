import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vehiculo, VehiculoService } from './services/vehiculo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  vehiculos = signal<Vehiculo[]>([]);
  mensajeError = signal('');

  placa = '';
  propietario = '';
  marca = '';
  fabricacion = 2020;
  valor_comercial = 0;

  constructor(private vehiculoService: VehiculoService) {}

  async ngOnInit() {
    await this.cargar();
  }

  async cargar() {
    try {
      const datos = await this.vehiculoService.listar();
      this.vehiculos.set(datos);
    } catch (err: any) {
      this.mensajeError.set(err.message);
    }
  }

  async registrar() {
    this.mensajeError.set('');
    try {
      const nuevo = await this.vehiculoService.crear({
        placa: this.placa,
        propietario: this.propietario,
        marca: this.marca,
        fabricacion: this.fabricacion,
        valor_comercial: this.valor_comercial
      });

      this.vehiculos.update(lista => [...lista, nuevo]);
      this.placa = '';
      this.propietario = '';
      this.marca = '';
      this.fabricacion = 2020;
      this.valor_comercial = 0;
    } catch (err: any) {
      this.mensajeError.set(err.message);
    }
  }
}
