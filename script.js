const productos = document.querySelectorAll('input[name="producto"]');
const totalElement = document.getElementById('total');

productos.forEach(producto => {
    producto.addEventListener('change', () => {
        let total = 0;
        productos.forEach(p => {
            if (p.checked) total += parseFloat(p.value);
        });
        totalElement.textContent = total.toFixed(2);
    });
});

document.getElementById('formVenta').addEventListener('submit', function(e) {
    e.preventDefault();

    const cliente = document.getElementById('cliente').value;
    const total = totalElement.textContent;
    const fecha = new Date().toLocaleString();

    document.getElementById('resultado').innerHTML = `
        Venta registrada:<br>
        Cliente: <strong>${cliente}</strong><br>
        Total: <strong>$${total}</strong><br>
        Fecha y hora: <strong>${fecha}</strong>
    `;
});
