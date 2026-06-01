# Guia rapida de pruebas con Jest

## 1. Que hicimos

Este proyecto resuelve los 4 puntos de la guia:

1. Conversor de temperatura
2. Validador de contrasenas
3. Gestor de usuarios
4. Pruebas del CRUD de productos

## 2. Como pensar una prueba

La idea central es `Arrange -> Act -> Assert`.

- Arrange: preparar los datos
- Act: ejecutar la funcion o la peticion HTTP
- Assert: comparar el resultado real con el esperado

Ejemplo mental:

- Arrange: tengo `0`
- Act: llamo `celsiusToFahrenheit(0)`
- Assert: espero `32`

## 3. Diferencia entre prueba unitaria y prueba de API

### Prueba unitaria

Prueba una funcion aislada.

Ejemplos de este proyecto:

- `utils/temperature.js`
- `utils/passwordValidator.js`
- `utils/userManager.js`

### Prueba de API

Prueba una ruta HTTP.

Ejemplo de este proyecto:

- `tests/api/producto.test.js`

Aqui usamos `supertest` para simular peticiones `GET`, `POST`, `PUT` y `DELETE`.

## 4. Por que separamos `app.js` de `server.js`

`app.js` ahora solo construye la aplicacion Express.

`server.js` hace dos cosas de infraestructura:

1. conecta la base de datos
2. levanta el servidor

Eso permite probar la API sin encender el servidor real.

Analogía:

- `app.js` es el carro armado
- `server.js` es meterle gasolina y ponerlo a rodar
- en test nos interesa revisar el carro, no abrir la carretera

## 5. Archivos importantes

- `utils/temperature.js`: funciones de conversion
- `utils/passwordValidator.js`: reglas de contrasena
- `utils/userManager.js`: agrega, busca y elimina usuarios
- `tests/unit/*.test.js`: pruebas unitarias
- `tests/api/producto.test.js`: pruebas del CRUD
- `controllers/producto.js`: respuestas de la API
- `app.js`: app lista para Supertest

## 6. Comandos que debe saber

Instalar dependencias:

```bash
npm install
```

Ejecutar pruebas:

```bash
npm test
```

Ver cobertura:

```bash
npm run test:coverage
```

## 7. Resultado actual

- 4 suites de prueba
- 18 pruebas pasando
- cobertura total cercana al 87%

## 8. Como llenar la plantilla tipo Sofia

Puede hacer una tabla o seccion por cada bloque de prueba.

### Evidencia 1: Conversion de temperatura

- Requerimiento funcional: convertir Celsius a Fahrenheit y Fahrenheit a Celsius
- Objetivo: validar que las funciones devuelvan resultados correctos
- Tipo de prueba: prueba unitaria
- Datos de entrada: `0`, `100`, `32`, `"hola"`
- Procedimiento:
  1. ejecutar `npm test`
  2. validar los casos del archivo `tests/unit/temperature.test.js`
  3. confirmar que Jest muestre `PASS`
- Resultado esperado:
  - `0 C -> 32 F`
  - `100 C -> 212 F`
  - `32 F -> 0 C`
  - texto -> error
- Resultado obtenido: prueba exitosa

### Evidencia 2: Validacion de contrasenas

- Requerimiento funcional: validar longitud minima, mayusculas y numeros
- Objetivo: comprobar que la contrasena solo sea valida cuando cumpla todas las reglas
- Tipo de prueba: prueba unitaria
- Datos de entrada: `Seguro123`, `seguro123`, `Seguraaaa`, `12345678`
- Procedimiento:
  1. ejecutar `npm test`
  2. revisar `tests/unit/passwordValidator.test.js`
  3. tomar pantallazo del `PASS`
- Resultado esperado: solo la contrasena completa debe ser valida
- Resultado obtenido: prueba exitosa

### Evidencia 3: Gestion de usuarios

- Requerimiento funcional: agregar, buscar y eliminar usuarios
- Objetivo: verificar que el gestor manipule correctamente la lista de usuarios
- Tipo de prueba: prueba unitaria
- Datos de entrada: usuario `{ id: 1, name: 'Camilo' }`
- Procedimiento:
  1. ejecutar `npm test`
  2. revisar `tests/unit/userManager.test.js`
  3. tomar pantallazo del `PASS`
- Resultado esperado:
  - agrega usuario
  - encuentra usuario
  - elimina usuario
  - rechaza ids invalidos
- Resultado obtenido: prueba exitosa

### Evidencia 4: CRUD de productos

- Requerimiento funcional: validar rutas `POST`, `GET`, `GET /:id`, `PUT`, `DELETE`
- Objetivo: comprobar que la API responda con estado y cuerpo correctos
- Tipo de prueba: prueba de API
- Herramientas: Jest + Supertest
- Procedimiento:
  1. ejecutar `npm test`
  2. revisar `tests/api/producto.test.js`
  3. tomar pantallazo del `PASS`
  4. ejecutar `npm run test:coverage`
  5. tomar pantallazo de la tabla de cobertura
- Resultado esperado:
  - `POST` crea producto
  - `GET` lista productos
  - `GET /:id` obtiene un producto
  - `GET /:id` responde `404` si no existe
  - `PUT` actualiza producto
  - `DELETE` elimina producto
- Resultado obtenido: prueba exitosa

## 9. Que explicar si el profesor pregunta

### Que es Jest

Framework de pruebas que ejecuta tests y compara resultados esperados contra resultados reales.

### Que es Supertest

Libreria que permite hacer peticiones HTTP a una app Express sin levantar un servidor real.

### Que significa un mock

Es una simulacion controlada de una dependencia externa.

En este proyecto, el CRUD se prueba sin usar Mongo real. En lugar de eso, se simula el modelo `Producto`.

### Que significa cobertura

Es el porcentaje de codigo que fue ejecutado por las pruebas.
