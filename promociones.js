document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('promoForm');
  const totalSin = document.getElementById('totalSin');
  const descuentoEl = document.getElementById('descuento');
  const totalFinalEl = document.getElementById('totalFinal');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const precio = Number(document.getElementById('producto').value);
    const cantidad = Number(document.getElementById('cantidad').value);
    const promo = document.getElementById('promo').value;

    if (!precio || !cantidad || !promo) {
      alert('Por favor completá todos los campos.');
      return;
    }

    let totalSinDescuento = precio * cantidad;
    let descuento = 0;

    if (promo === '50segundo' && cantidad >= 2) {
      descuento = precio * 0.5;
    } else if (promo === '3x2' && cantidad >= 3) {
      descuento = precio;
    } else if (promo === '10descuento' && totalSinDescuento > 30000) {
      descuento = totalSinDescuento * 0.10;
    }

    const totalFinal = totalSinDescuento - descuento;

    // ✅ Usamos Intl.NumberFormat para que no redondee ni recorte
    const formato = new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });

    totalSin.textContent = formato.format(totalSinDescuento);
    descuentoEl.textContent = formato.format(descuento);
    totalFinalEl.textContent = formato.format(totalFinal);
  });
});

