# Portafolio Clima Aysén - Módulo 5

Aplicación web desarrollada como portafolio del Módulo 5 del programa Front-End Trainee.

El proyecto corresponde a una evolución del portafolio del Módulo 4, incorporando Programación Orientada a Objetos, características modernas de JavaScript ES6+, consumo de datos mediante programación asíncrona y actualización dinámica del DOM.

## Descripción de la aplicación

La aplicación permite consultar el clima de distintas localidades de la Región de Aysén.

En la página principal se muestra un listado de lugares con clima actual, temperatura y estado del tiempo.  
Al ingresar al detalle de una localidad, se visualiza:

- Clima actual.
- Pronóstico semanal.
- Estadísticas de la semana.
- Alertas de clima.

## Tecnologías utilizadas

- HTML5
- CSS3
- Bootstrap
- JavaScript ES6+
- Programación Orientada a Objetos
- Async / Await
- Promesas
- Manipulación del DOM

## Estructura de clases

El proyecto utiliza dos clases principales:

### WeatherApiClient

Esta clase simula el consumo de una API de clima utilizando una promesa y `setTimeout`.

Su responsabilidad es entregar datos de clima para cada ciudad, incluyendo:

- Nombre de la ciudad.
- Temperatura actual.
- Estado del clima.
- Ícono asociado.
- Pronóstico semanal.

### WeatherApp

Esta clase organiza la lógica principal de la aplicación.

Sus responsabilidades son:

- Gestionar la lista de localidades.
- Cargar los datos del clima.
- Renderizar las tarjetas del Home.
- Renderizar el detalle de cada ciudad.
- Calcular estadísticas semanales.
- Generar alertas de clima.

## API utilizada

En esta versión se utiliza una API simulada mediante JavaScript, con una estructura similar a una respuesta real de clima.

La clase `WeatherApiClient` utiliza programación asíncrona para simular una petición externa y devolver datos climáticos mediante una promesa.

Esto permite demostrar el uso de:

- `async`
- `await`
- `Promise`
- manejo de datos en formato de objetos y arreglos

## Estadísticas semanales

Las estadísticas se calculan a partir del pronóstico semanal generado para cada localidad.

Se obtiene:

- Temperatura mínima.
- Temperatura máxima.
- Temperatura promedio.
- Cantidad de días soleados.
- Cantidad de días lluviosos.
- Cantidad de días nublados.

## Alertas de clima

La aplicación genera alertas simples según los datos calculados:

- Alerta de calor si el promedio semanal supera los 10°C.
- Semana lluviosa si existen 3 o más días de lluvia.
- Alerta de frío si la temperatura mínima es igual o menor a 1°C.
- Sin alertas importantes cuando no se cumplen las condiciones anteriores.

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Ejecutar el archivo `index.html` en el navegador.
4. Seleccionar una localidad y revisar su detalle.

## Repositorio

Enlace al repositorio público de GitHub:


## Autora

Desarrollado por Ingrid Pustela - 2026