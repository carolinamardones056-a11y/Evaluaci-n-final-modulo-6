function mostrarError(error) {
    let textoError = 'Error desconocido';
    if (error.response && error.response.data && error.response.data.error) {
        textoError = error.response.data.error;
    } else if (error.message) {
        textoError = error.message;
    }
    
    const divError = document.getElementById('divError');
    divError.innerText = textoError;
    
    setTimeout(() => {
        divError.innerText = '';
    }, 3000);
}

function pintarMascotas(mascotas) {
    const lista = document.getElementById('listaMascotas');
    lista.innerHTML = '';
    
    mascotas.forEach(mascota => {
        const li = document.createElement('li');
        li.innerText = `Mascota: ${mascota.nombre} - Dueño: ${mascota.rut}`;
        lista.appendChild(li);
    });
}

async function obtenerTodas() {
    try {
        const res = await axios.get('/mascotas');
        pintarMascotas(res.data);
    } catch (error) {
        mostrarError(error);
    }
}

async function agregarMascota() {
    try {
        const nombre = document.getElementById('inputNombre').value;
        const rut = document.getElementById('inputRut').value;
        
        if (!nombre || !rut) {
            throw new Error("Por favor, ingrese el nombre y el RUT.");
        }

        await axios.post('/mascotas', { nombre: nombre, rut: rut });
        
        document.getElementById('inputNombre').value = '';
        document.getElementById('inputRut').value = '';
        obtenerTodas();
    } catch (error) {
        mostrarError(error);
    }
}

async function buscarPorNombre() {
    try {
        const nombre = document.getElementById('busqueda').value;
        if (!nombre) throw new Error("Escriba un nombre para buscar");
        
        const res = await axios.get(`/mascotas?nombre=${nombre}`);
        pintarMascotas([res.data]);
    } catch (error) {
        mostrarError(error);
        pintarMascotas([]);
    }
}

async function buscarPorRut() {
    try {
        const rut = document.getElementById('busqueda').value;
        if (!rut) throw new Error("Escriba un RUT para buscar");

        const res = await axios.get(`/mascotas?rut=${rut}`);
        pintarMascotas(res.data);
    } catch (error) {
        mostrarError(error);
        pintarMascotas([]);
    }
}

async function eliminarPorNombre() {
    try {
        const nombre = document.getElementById('busqueda').value;
        if (!nombre) throw new Error("Escriba un nombre para eliminar");

        await axios.delete(`/mascotas?nombre=${nombre}`);
        obtenerTodas();
        document.getElementById('busqueda').value = '';
    } catch (error) {
        mostrarError(error);
    }
}

async function eliminarPorRut() {
    try {
        const rut = document.getElementById('busqueda').value;
        if (!rut) throw new Error("Escriba un RUT para eliminar");

        await axios.delete(`/mascotas?rut=${rut}`);
        obtenerTodas();
        document.getElementById('busqueda').value = '';
    } catch (error) {
        mostrarError(error);
    }
}

obtenerTodas();
