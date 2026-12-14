const target = new Date('2026-12-26T14:00:00-06:00').getTime();
    const el = document.getElementById('countdown');
    function renderCountdown() {
      const remaining = Math.max(0, Math.floor((target - Date.now()) / 1000));
      if (!remaining) {
        el.innerHTML = '<div class="box" style="grid-column:1/-1"><b>¡Ha llegado el gran día!</b><span>Bienvenidos</span></div>';
        return;
      }
      const units = [
        [Math.floor(remaining / 86400), 'Días'],
        [Math.floor(remaining / 3600) % 24, 'Horas'],
        [Math.floor(remaining / 60) % 60, 'Minutos'],
        [remaining % 60, 'Segundos']
      ];
      el.innerHTML = units.map(([value, label]) => `<div class="box"><b>${String(value).padStart(2,'0')}</b><span>${label}</span></div>`).join('');
    }
    renderCountdown();
    setInterval(renderCountdown, 1000);
