const ciudades = [
    {
        id: 1,
        nombre: "Coyhaique",
        temperatura: 8,
        estado: "Parcialmente nublado",
        icono: "🌤️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 3, max: 8, estado: "Lluvioso" },
            { dia: "Martes", min: 4, max: 9, estado: "Parcialmente nublado" },
            { dia: "Miércoles", min: 2, max: 7, estado: "Lluvioso" },
            { dia: "Jueves", min: 1, max: 6, estado: "Nublado" },
            { dia: "Viernes", min: 0, max: 5, estado: "Lluvioso" },
            { dia: "Sábado", min: 3, max: 9, estado: "Parcialmente nublado" },
            { dia: "Domingo", min: 4, max: 11, estado: "Soleado" }
        ]
    },
    {
        id: 2,
        nombre: "Puerto Aysén",
        temperatura: 6,
        estado: "Lluvioso",
        icono: "🌧️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 4, max: 7, estado: "Lluvioso" },
            { dia: "Martes", min: 5, max: 8, estado: "Lluvioso" },
            { dia: "Miércoles", min: 4, max: 9, estado: "Nublado" },
            { dia: "Jueves", min: 3, max: 7, estado: "Lluvioso" },
            { dia: "Viernes", min: 2, max: 6, estado: "Lluvioso" },
            { dia: "Sábado", min: 5, max: 9, estado: "Parcialmente nublado" },
            { dia: "Domingo", min: 6, max: 10, estado: "Nublado" }
        ]
    },
    {
        id: 3,
        nombre: "Chile Chico",
        temperatura: 10,
        estado: "Soleado",
        icono: "☀️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 6, max: 12, estado: "Soleado" },
            { dia: "Martes", min: 5, max: 11, estado: "Soleado" },
            { dia: "Miércoles", min: 4, max: 10, estado: "Parcialmente nublado" },
            { dia: "Jueves", min: 3, max: 9, estado: "Nublado" },
            { dia: "Viernes", min: 5, max: 12, estado: "Soleado" },
            { dia: "Sábado", min: 6, max: 13, estado: "Soleado" },
            { dia: "Domingo", min: 7, max: 14, estado: "Soleado" }
        ]
    },
    {
        id: 4,
        nombre: "Cochrane",
        temperatura: 5,
        estado: "Nublado",
        icono: "🌥️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 1, max: 6, estado: "Nublado" },
            { dia: "Martes", min: 2, max: 7, estado: "Lluvioso" },
            { dia: "Miércoles", min: 0, max: 5, estado: "Nublado" },
            { dia: "Jueves", min: -1, max: 4, estado: "Frío" },
            { dia: "Viernes", min: 1, max: 6, estado: "Parcialmente nublado" },
            { dia: "Sábado", min: 2, max: 8, estado: "Soleado" },
            { dia: "Domingo", min: 3, max: 9, estado: "Soleado" }
        ]
    },
    {
        id: 5,
        nombre: "Puerto Cisnes",
        temperatura: 7,
        estado: "Lluvia ligera",
        icono: "🌧️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 4, max: 8, estado: "Lluvioso" },
            { dia: "Martes", min: 5, max: 9, estado: "Lluvia ligera" },
            { dia: "Miércoles", min: 5, max: 9, estado: "Nublado" },
            { dia: "Jueves", min: 3, max: 7, estado: "Lluvioso" },
            { dia: "Viernes", min: 4, max: 8, estado: "Lluvioso" },
            { dia: "Sábado", min: 5, max: 10, estado: "Parcialmente nublado" },
            { dia: "Domingo", min: 6, max: 11, estado: "Soleado" }
        ]
    },
    {
        id: 6,
        nombre: "Villa O'Higgins",
        temperatura: 2,
        estado: "Frío",
        icono: "❄️",
        pronosticoSemanal: [
            { dia: "Lunes", min: -3, max: 3, estado: "Frío" },
            { dia: "Martes", min: -2, max: 4, estado: "Nublado" },
            { dia: "Miércoles", min: -4, max: 2, estado: "Frío" },
            { dia: "Jueves", min: -5, max: 1, estado: "Nieve" },
            { dia: "Viernes", min: -3, max: 3, estado: "Nieve" },
            { dia: "Sábado", min: -1, max: 5, estado: "Parcialmente nublado" },
            { dia: "Domingo", min: 0, max: 6, estado: "Soleado" }
        ]
    },
    {
        id: 7,
        nombre: "Balmaceda",
        temperatura: 4,
        estado: "Ventoso",
        icono: "💨",
        pronosticoSemanal: [
            { dia: "Lunes", min: 0, max: 5, estado: "Ventoso" },
            { dia: "Martes", min: 1, max: 6, estado: "Nublado" },
            { dia: "Miércoles", min: -1, max: 4, estado: "Ventoso" },
            { dia: "Jueves", min: -2, max: 3, estado: "Frío" },
            { dia: "Viernes", min: 0, max: 5, estado: "Parcialmente nublado" },
            { dia: "Sábado", min: 2, max: 8, estado: "Soleado" },
            { dia: "Domingo", min: 3, max: 9, estado: "Soleado" }
        ]
    },
    {
        id: 8,
        nombre: "La Junta",
        temperatura: 8,
        estado: "Chubascos",
        icono: "🌦️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 5, max: 9, estado: "Lluvioso" },
            { dia: "Martes", min: 6, max: 10, estado: "Chubascos" },
            { dia: "Miércoles", min: 5, max: 9, estado: "Nublado" },
            { dia: "Jueves", min: 4, max: 8, estado: "Lluvioso" },
            { dia: "Viernes", min: 5, max: 10, estado: "Parcialmente nublado" },
            { dia: "Sábado", min: 6, max: 11, estado: "Soleado" },
            { dia: "Domingo", min: 7, max: 12, estado: "Soleado" }
        ]
    },
    {
        id: 9,
        nombre: "Puerto Río Tranquilo",
        temperatura: 7,
        estado: "Parcialmente nublado",
        icono: "🌤️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 3, max: 8, estado: "Parcialmente nublado" },
            { dia: "Martes", min: 4, max: 9, estado: "Soleado" },
            { dia: "Miércoles", min: 3, max: 8, estado: "Nublado" },
            { dia: "Jueves", min: 2, max: 7, estado: "Lluvioso" },
            { dia: "Viernes", min: 3, max: 9, estado: "Parcialmente nublado" },
            { dia: "Sábado", min: 5, max: 11, estado: "Soleado" },
            { dia: "Domingo", min: 6, max: 12, estado: "Soleado" }
        ]
    },
    {
        id: 10,
        nombre: "Melinka",
        temperatura: 9,
        estado: "Lluvioso",
        icono: "🌧️",
        pronosticoSemanal: [
            { dia: "Lunes", min: 6, max: 10, estado: "Lluvioso" },
            { dia: "Martes", min: 7, max: 11, estado: "Lluvioso" },
            { dia: "Miércoles", min: 6, max: 10, estado: "Nublado" },
            { dia: "Jueves", min: 5, max: 9, estado: "Lluvioso" },
            { dia: "Viernes", min: 6, max: 10, estado: "Chubascos" },
            { dia: "Sábado", min: 7, max: 12, estado: "Parcialmente nublado" },
            { dia: "Domingo", min: 8, max: 13, estado: "Soleado" }
        ]
    }
];