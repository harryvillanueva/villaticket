

const eventosSimulados = [
    {
        id: 1,
        titulo: "Festival de Rock: The Warning",
        fecha: "2025-06-15T20:00:00",
        ubicacion: "Arena CDMX",
        precio: 50.00,
        imagen: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        categoria: "Conciertos",
        stock: 100
    },
    {
        id: 2,
        titulo: "Stand Up Comedy: La Risa",
        fecha: "2025-07-20T21:30:00",
        ubicacion: "Teatro Metropolitan",
        precio: 35.50,
        imagen: "https://images.unsplash.com/photo-1585672937965-031e345862b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        categoria: "Stand-up",
        stock: 50
    },
    {
        id: 3,
        titulo: "Curso Intensivo Java Spring",
        fecha: "2025-09-10T09:00:00",
        ubicacion: "Online (Zoom)",
        precio: 120.00,
        imagen: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        categoria: "Cursos",
        stock: 20
    },
    {
        id: 4,
        titulo: "Final de Campeonato de eSports",
        fecha: "2025-10-05T15:00:00",
        ubicacion: "Centro de Convenciones",
        precio: 25.00,
        imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        categoria: "Deportes",
        stock: 150
    }
];

document.addEventListener('DOMContentLoaded', () => {
    cargarEventos();
});

function cargarEventos() {
    const contenedor = document.getElementById('grid-eventos');
    contenedor.innerHTML = ''; 

    eventosSimulados.forEach(evento => {
        
        const fechaObj = new Date(evento.fecha);
        const dia = fechaObj.getDate();
        const mes = fechaObj.toLocaleString('es-ES', { month: 'short' }).replace('.', '');

        const card = document.createElement('div');
        card.className = 'card-evento';
        
        card.innerHTML = `
            <div class="card-image-wrapper">
                <img src="${evento.imagen}" alt="${evento.titulo}" class="card-img">
                <div class="date-badge">
                    <span class="date-day">${dia}</span>
                    <span class="date-month">${mes}</span>
                </div>
            </div>
            
            <div class="card-body">
                <span class="card-category">${evento.categoria}</span>
                <h3 class="card-title">${evento.titulo}</h3>
                
                <div class="card-info">
                    <span class="material-icons-outlined" style="font-size: 16px;">place</span>
                    ${evento.ubicacion}
                </div>
                
                <div class="card-footer">
                    <div class="price-tag">
                        Desde <br>
                        <span class="price-amount">${evento.precio.toFixed(2)} €</span>
                    </div>
                    <button class="btn-buy-card" onclick="comprarEntrada(${evento.id})">
                        Ver Entradas
                    </button>
                </div>
            </div>
        `;
        
        contenedor.appendChild(card);
    });
}








     

       

               