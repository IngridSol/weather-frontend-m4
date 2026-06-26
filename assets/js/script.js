
class WeatherApiClient {

    async obtenerClimaCiudad(nombreCiudad) {

        // Simula una respuesta de API usando una promesa.
        // En un proyecto real, aquí iría fetch() hacia una API de clima.
        return new Promise((resolve) => {

            setTimeout(() => {

                const datos = {
                    nombre: nombreCiudad,
                    temperatura: Math.floor(Math.random() * 12) + 2,
                    estados: ["Soleado", "Lluvioso", "Nublado", "Parcialmente nublado", "Ventoso"],
                    pronosticoSemanal: []
                };

                const estadosClima = ["Soleado", "Lluvioso", "Nublado", "Parcialmente nublado", "Ventoso"];
                const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

                dias.forEach((dia) => {

                    const minima = Math.floor(Math.random() * 6);
                    const maxima = minima + Math.floor(Math.random() * 8) + 3;

                    datos.pronosticoSemanal.push({
                        dia: dia,
                        min: minima,
                        max: maxima,
                        estado: estadosClima[Math.floor(Math.random() * estadosClima.length)]
                    });

                });

                datos.estado = estadosClima[Math.floor(Math.random() * estadosClima.length)];
                datos.icono = this.obtenerIcono(datos.estado);

                resolve(datos);

            }, 600);

        });
    }

    obtenerIcono(estado) {

        if (estado === "Soleado") {
            return "☀️";
        } else if (estado === "Lluvioso") {
            return "🌧️";
        } else if (estado === "Nublado") {
            return "☁️";
        } else if (estado === "Parcialmente nublado") {
            return "🌤️";
        } else if (estado === "Ventoso") {
            return "💨";
        } else {
            return "🌦️";
        }
    }
}

class WeatherApp {

    constructor(apiClient) {
        this.apiClient = apiClient;
        this.lugares = [
            "Coyhaique",
            "Puerto Aysén",
            "Chile Chico",
            "Cochrane",
            "Puerto Cisnes",
            "Villa O'Higgins",
            "Balmaceda",
            "La Junta",
            "Puerto Río Tranquilo",
            "Melinka"
        ];
    }

    async cargarHome() {

        const contenedor = document.getElementById("contenedor-ciudades");

        if (!contenedor) {
            return;
        }

        contenedor.innerHTML = "<p>Cargando datos del clima...</p>";

        try {

            const datosLugares = [];

            for (const lugar of this.lugares) {
                const clima = await this.apiClient.obtenerClimaCiudad(lugar);
                datosLugares.push(clima);
            }

            contenedor.innerHTML = "";

            datosLugares.forEach((ciudad) => {

                contenedor.innerHTML += `
                    <div class="col-md-4">
                        <div class="card place-card">
                            <div class="card-body">
                                <h5 class="card-title">${ciudad.nombre}</h5>
                                <p>${ciudad.icono} ${ciudad.temperatura}°C</p>
                                <p>${ciudad.estado}</p>
                                <a href="detalle.html?ciudad=${encodeURIComponent(ciudad.nombre)}"
                                   class="btn btn-primary">
                                    Ver detalle
                                </a>
                            </div>
                        </div>
                    </div>
                `;

            });

        } catch (error) {

            contenedor.innerHTML = "<p>Error al cargar los datos del clima.</p>";
            console.log("Error:", error);

        }
    }

    async cargarDetalle() {

        const parametros = new URLSearchParams(window.location.search);
        const nombreCiudad = parametros.get("ciudad");

        if (!nombreCiudad) {
            return;
        }

        const titulo = document.getElementById("nombre-ciudad");
        const climaActual = document.getElementById("clima-actual");
        const pronostico = document.getElementById("pronostico-semanal");
        const estadisticas = document.getElementById("estadisticas-semana");
        const alertas = document.getElementById("alertas-clima");

        if (titulo) {
            titulo.textContent = nombreCiudad;
        }

        if (climaActual) {
            climaActual.innerHTML = "<p>Cargando detalle del clima...</p>";
        }

        try {

            const ciudad = await this.apiClient.obtenerClimaCiudad(nombreCiudad);

            if (climaActual) {
                climaActual.innerHTML = `
                    <h2>Clima actual</h2>
                    <p>${ciudad.icono} Temperatura: ${ciudad.temperatura}°C</p>
                    <p>Estado: ${ciudad.estado}</p>
                `;
            }

            if (pronostico) {

                pronostico.innerHTML = "";

                ciudad.pronosticoSemanal.forEach((dia) => {

                    pronostico.innerHTML += `
                        <article class="col-md-3">
                            <div class="card text-center forecast-card">
                                <div class="card-body">
                                    <h5>${dia.dia}</h5>
                                    <p>${this.apiClient.obtenerIcono(dia.estado)} ${dia.estado}</p>
                                    <p>Mín: ${dia.min}°C / Máx: ${dia.max}°C</p>
                                </div>
                            </div>
                        </article>
                    `;

                });
            }

            if (estadisticas) {

                const datos = this.calcularEstadisticas(ciudad.pronosticoSemanal);

                estadisticas.innerHTML = `
                    <h2>Estadísticas de la semana</h2>
                    <p>Temperatura mínima: ${datos.minima}°C</p>
                    <p>Temperatura máxima: ${datos.maxima}°C</p>
                    <p>Temperatura promedio: ${datos.promedio.toFixed(1)}°C</p>
                    <p>Días soleados: ${datos.diasSoleados}</p>
                    <p>Días lluviosos: ${datos.diasLluviosos}</p>
                    <p>Días nublados: ${datos.diasNublados}</p>
                `;

                if (alertas) {
                    alertas.innerHTML = this.generarAlertas(datos);
                }
            }

        } catch (error) {

            if (climaActual) {
                climaActual.innerHTML = "<p>Error al cargar el detalle del clima.</p>";
            }

            console.log("Error:", error);
        }
    }

    calcularEstadisticas(pronosticoSemanal) {

        let minima = pronosticoSemanal[0].min;
        let maxima = pronosticoSemanal[0].max;
        let sumaTemperaturas = 0;

        let diasSoleados = 0;
        let diasLluviosos = 0;
        let diasNublados = 0;

        pronosticoSemanal.forEach((dia) => {

            if (dia.min < minima) {
                minima = dia.min;
            }

            if (dia.max > maxima) {
                maxima = dia.max;
            }

            sumaTemperaturas += (dia.min + dia.max) / 2;

            if (dia.estado === "Soleado") {
                diasSoleados++;
            }

            if (dia.estado === "Lluvioso") {
                diasLluviosos++;
            }

            if (dia.estado === "Nublado" || dia.estado === "Parcialmente nublado") {
                diasNublados++;
            }

        });

        const promedio = sumaTemperaturas / pronosticoSemanal.length;

        return {
            minima,
            maxima,
            promedio,
            diasSoleados,
            diasLluviosos,
            diasNublados
        };
    }

    generarAlertas(datos) {

        let mensaje = "<h2>Alertas de clima</h2>";

        if (datos.promedio > 10) {
            mensaje += "<p>⚠️ Alerta de calor: el promedio semanal supera los 10°C.</p>";
        } else if (datos.diasLluviosos >= 3) {
            mensaje += "<p>🌧️ Semana lluviosa: se esperan varios días de lluvia.</p>";
        } else if (datos.minima <= 1) {
            mensaje += "<p>❄️ Alerta de frío: se esperan temperaturas muy bajas.</p>";
        } else {
            mensaje += "<p>✅ No hay alertas importantes para esta semana.</p>";
        }

        return mensaje;
    }
}

const apiClient = new WeatherApiClient();
const app = new WeatherApp(apiClient);

app.cargarHome();
app.cargarDetalle();