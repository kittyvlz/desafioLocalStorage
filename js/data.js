let textoGuardado = document.getElementById('data');
let texto = localStorage.getItem('text');

if (texto) {
    textoGuardado.innerHTML = texto;
}else {
    textoGuardado.innerHTML = 'No hay texto guardado';
}   