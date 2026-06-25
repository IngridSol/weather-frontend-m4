function obtenerIcono(estado) {
    if (estado == "Soleado") {
        return "☀️";
    } else if (estado == "Lluvioso" || estado == "Lluvia ligera" || estado == "Chubascos") {
        return "🌧️";
    } else if (estado == "Nublado") {
        return "☁️";
    } else if (estado == "Parcialmente nublado") {
        return "🌤️";
    } else if (estado == "Frío" || estado == "Nieve") {
        return "❄️";
    } else if (estado == "Ventoso") {
        return "💨";
    } else {
        return "🌦️";
    }
}

function buscarCiudad(nombreCiudad) {
    for (let i = 0; i < ciudades.length; i++) {
        if (ciudades[i].nombre == nombreCiudad) {
            return ciudades[i];
        }
    }
}

function calcularEstadisticas(pronostico) {
    let minima = pronostico[0].min;
    let maxima = pronostico[0].max;
    let sumaTemperaturas = 0;

    let diasSoleados = 0;
    let diasLluviosos = 0;
    let diasNublados = 0;
    let diasFrios = 0;

    for (let i = 0; i < pronostico.length; i++) {
        if (pronostico[i].min < minima) {
            minima = pronostico[i].min;
        }

        if (pronostico[i].max > maxima) {
            maxima = pronostico[i].max;
        }

        sumaTemperaturas += (pronostico[i].min + pronostico[i].max) / 2;

        if (pronostico[i].estado == "Soleado") {
            diasSoleados++;
        } else if (
            pronostico[i].estado == "Lluvioso" ||
            pronostico[i].estado == "Lluvia ligera" ||
            pronostico[i].estado == "Chubascos"
        ) {
            diasLluviosos++;
        } else if (
            pronostico[i].estado == "Nublado" ||
            pronostico[i].estado == "Parcialmente nublado"
        ) {
            diasNublados++;
        } else if (
            pronostico[i].estado == "Frío" ||
            pronostico[i].estado == "Nieve"
        ) {
            diasFrios++;
        }
    }

    let promedio = sumaTemperaturas / pronostico.length;
    let resumen = "";

    if (diasSoleados > diasLluviosos && diasSoleados > diasNublados) {
        resumen = "Semana mayormente soleada.";
    } else if (diasLluviosos >= diasSoleados && diasLluviosos >= diasNublados) {
        resumen = "Semana fría con varias lluvias.";
    } else if (diasFrios > 1) {
        resumen = "Semana fría, se recomienda abrigarse.";
    } else {
        resumen = "Semana variable con cambios de clima.";
    }

    return {
        minima: minima,
        maxima: maxima,
        promedio: promedio,
        diasSoleados: diasSoleados,
        diasLluviosos: diasLluviosos,
        diasNublados: diasNublados,
        diasFrios: diasFrios,
        resumen: resumen
    };
}

const contenedor = document.getElementById("contenedor-ciudades");

if (contenedor) {
    ciudades.forEach(ciudad => {
        contenedor.innerHTML += `
            <div class="col-md-4">
                <div class="card place-card">
                    <div class="card-body">
                        <h5 class="card-title">${ciudad.nombre}</h5>
                        <p>${ciudad.icono} ${ciudad.temperatura}°C</p>
                        <p>${ciudad.estado}</p>
                        <a href="detalle.html?ciudad=${encodeURIComponent(ciudad.nombre)}" class="btn btn-primary">
                            Ver detalle
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
}

const parametros = new URLSearchParams(window.location.search);
const nombreCiudad = parametros.get("ciudad");

if (nombreCiudad) {
    const ciudad = buscarCiudad(nombreCiudad);

    if (ciudad) {
        const titulo = document.getElementById("nombre-ciudad");
        const climaActual = document.getElementById("clima-actual");
        const pronostico = document.getElementById("pronostico-semanal");
        const estadisticas = document.getElementById("estadisticas-semana");

        if (titulo) {
            titulo.textContent = ciudad.nombre;
        }

        if (climaActual) {
            climaActual.innerHTML = `
                <h2>Clima actual</h2>
                <p>${ciudad.icono} Temperatura: ${ciudad.temperatura}°C</p>
                <p>Estado: ${ciudad.estado}</p>
            `;
        }

        if (pronostico) {
            pronostico.innerHTML = "";

            ciudad.pronosticoSemanal.forEach(dia => {
                pronostico.innerHTML += `
                    <article class="col-md-3">
                        <div class="card text-center forecast-card">
                            <div class="card-body">
                                <h5>${dia.dia}</h5>
                                <p>${obtenerIcono(dia.estado)} ${dia.estado}</p>
                                <p>Mín: ${dia.min}°C / Máx: ${dia.max}°C</p>
                            </div>
                        </div>
                    </article>
                `;
            });
        }

        if (estadisticas) {
            const datos = calcularEstadisticas(ciudad.pronosticoSemanal);

            estadisticas.innerHTML = `
                <h2>Estadísticas de la semana</h2>
                <p>Temperatura mínima: ${datos.minima}°C</p>
                <p>Temperatura máxima: ${datos.maxima}°C</p>
                <p>Temperatura promedio: ${datos.promedio.toFixed(1)}°C</p>
                <p>Días soleados: ${datos.diasSoleados}</p>
                <p>Días lluviosos: ${datos.diasLluviosos}</p>
                <p>Días nublados: ${datos.diasNublados}</p>
                <p>${datos.resumen}</p>
            `;
        }
    }
}