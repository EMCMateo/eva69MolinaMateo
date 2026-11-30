# Sistema de Matrícula Vehicular

Aplicación web para registrar y consultar vehículos implementada con arquitectura en capa, backend en Node.js con base de datos SQLite y frontend en Angular consumiendo la API REST mediante fetch


## Requisitos Previos

- Node.js y npm

## Comandos de Ejecución

### 1. Backend

```bash
cd backend
npm install
npm start
```

El servidor quedara en escucha (http://localhost:3000) y creará automáticamente la base de datos SQLite  ejecutando `schema.sql`.

### 2. Frontend (Angular)

En otra terminal:

```bash
cd frontend
npm install
npx ng serve
```

Abre el navegador (http://localhost:4200).

## Endpoints Implementados

- `GET /vehiculos`: devuelve la lista de vehículos almacenados en la bdd.
- `POST /vehiculos`: valida las reglas de negocio, calcula el impuesto y el código de revisión en la capa de servicios, persiste el registro y devuelve el objeto creado

## Reglas de Negocio y Validaciones
Todo sacado del AVAC

1. **Cálculo del impuesto:**
   - Base: 2.5 % del valor_comercial.
   - Recargo: + 10 % sobre el impuesto base si fabricacion < 2010.
   - Descuento: - USD 30 si marca inicia con vocal
   - Mínimo USD 0 y redondeo a 2 decimales.
2. **Código de revisión:**
   - Concatenación de los 3 primeros caracteres de la placa + longitud del propietario (sin espacios iniciales/finales, contando espacios internos) + último dígito de fabricacion.
3. **Integridad:**
   - La placa debe tener un guion (-) en la cuarta posición.
   - No se permiten placas duplicadas.
   - El valor_comercial debe ser mayor o igual a 0.

## Resultados de Pruebas

Se ingresó la placa  ABC-123, junto con el nombre Ana Perez, con su respectiva marca Audi, del año 2009 y el valor de 10000, efectivamente salió el impuesto es 245.00 y el código de revision ABC99.


Se ingresó la placa  ABC-321, junto con el nombre Mateo Molina, con su respectiva marca BMW, del año 2006 y el valor de 50000, efectivamente salió el impuesto es 1375 y al sobrepasar los 500$ de impuesto se pinta la caja de color naranja y el código de revision ABC126 12 caracteres de "Mateo Molina" y el carro es de 2006.

Se ingresó la placa  ABC, junto con el nombre Einar, con su respectiva marca BMW, del año 2000  y el valor de 15000, Salio error por que la placa no tiene guion en la 4ta posicion, esta verficacion se hizo en el vehiculo.service.js

Se ingresó la placa  ABC-123, junto con el nombre Juan, con su respectiva marca Audi, del año 2005 y el valor de 3000, Salio error por que no pueden estar repetida la placa.

Se ingresó la placa  ABC-642, junto con el nombre Juan, con su respectiva marca Audi, del año 2005 y el valor de 0,  Salio error porque el valor comercial no puede ser 0.