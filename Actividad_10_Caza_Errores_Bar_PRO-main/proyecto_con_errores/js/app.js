document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const navButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');

  if (navButton && nav) {
    navButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navButton.setAttribute('aria-expanded', isOpen.toString());
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navButton.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !navButton.contains(event.target) && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navButton.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Filtros de carta
  const chips = document.querySelectorAll('.filtro-chip');
  const cards = document.querySelectorAll('.drink-card');

  chips.forEach((chip) => {
    chip.setAttribute('aria-pressed', chip.classList.contains('is-active').toString());
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;

      chips.forEach((item) => {
        const isActive = item === chip;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-pressed', isActive.toString());
      });

      cards.forEach((card) => {
        const visible = filter === 'todos' || card.dataset.category === filter;
        card.style.display = visible ? 'block' : 'none';
      });
    });
  });

  // Validación y manejo del formulario
  const form = document.querySelector('#reserva-form');
  const message = document.querySelector('#mensaje-formulario');

  const safeLocalStorage = {
    getItem: (key) => {
      try {
        return localStorage.getItem(key);
      } catch (error) {
        return null;
      }
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
      } catch (error) {
        // Ignorar si el almacenamiento está deshabilitado.
      }
    }
  };

  if (form && message) {
    const validators = {
      nombre: (value) => value.trim().length >= 2 || 'El nombre debe tener al menos 2 caracteres.',
      correo: (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) || 'Ingresa un correo válido.';
      },
      telefono: (value) => {
        const telefonoLimpio = value.replace(/\s/g, '');
        const telefonoRegex = /^(\+57)?3\d{9}$/;
        return telefonoRegex.test(telefonoLimpio) || 'Ingresa un teléfono colombiano válido (ej: 3001234567).';
      },
      personas: (value) => {
        const num = Number(value);
        return (num >= 1 && num <= 10) || 'El número de personas debe estar entre 1 y 10.';
      },
      fecha: (value) => {
        const selectedDate = new Date(value);
        if (Number.isNaN(selectedDate.getTime())) {
          return 'Selecciona una fecha válida.';
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today || 'La fecha debe ser hoy o posterior.';
      },
      hora: (value) => value.trim() !== '' || 'Selecciona una hora válida.'
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const datos = {
        nombre: document.querySelector('#nombre').value.trim(),
        correo: document.querySelector('#correo').value.trim(),
        telefono: document.querySelector('#telefono').value.trim(),
        personas: document.querySelector('#personas').value,
        fecha: document.querySelector('#fecha').value,
        hora: document.querySelector('#hora').value.trim()
      };

      const errores = [];
      Object.entries(datos).forEach(([field, value]) => {
        if (field === 'personas') value = Number(value);
        const validator = validators[field];
        if (validator) {
          const result = validator(value);
          if (result !== true) errores.push(result);
        }
      });

      message.className = 'form-message';
      message.removeAttribute('role');
      message.textContent = '';

      if (errores.length > 0) {
        message.textContent = errores[0];
        message.classList.add('error');
        message.setAttribute('role', 'alert');
        return;
      }

      const fechaFormato = new Date(datos.fecha).toLocaleDateString('es-CO', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      message.textContent = `Reserva confirmada: ${datos.nombre}, ${fechaFormato} a las ${datos.hora}, para ${datos.personas} personas. Se enviará confirmación a ${datos.correo}.`;
      message.classList.add('success');
      message.setAttribute('role', 'alert');

      const reserva = {
        ...datos,
        timestamp: new Date().toISOString()
      };
      safeLocalStorage.setItem('ultima-reserva', JSON.stringify(reserva));
      form.reset();

      setTimeout(() => {
        message.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    });

    const ultimaReserva = safeLocalStorage.getItem('ultima-reserva');
    if (ultimaReserva) {
      try {
        const reserva = JSON.parse(ultimaReserva);
        const fechaFormato = new Date(reserva.fecha).toLocaleDateString('es-CO', {
          weekday: 'long',
          month: 'long',
          day: 'numeric'
        });

        const infoUltima = document.createElement('div');
        infoUltima.className = 'reserva-reciente success';
        infoUltima.innerHTML = `
          <p><strong>Tu última reserva registrada:</strong><br>
          ${reserva.nombre} - ${fechaFormato} a las ${reserva.hora}</p>
        `;
        infoUltima.style.marginTop = '16px';
        infoUltima.style.padding = '12px';
        infoUltima.style.borderRadius = '8px';
        infoUltima.style.background = 'rgba(126, 224, 184, 0.1)';
        infoUltima.style.borderLeft = '4px solid #7ee0b8';
        infoUltima.style.color = '#7ee0b8';
        form.appendChild(infoUltima);
      } catch (error) {
        // Ignorar si el contenido de almacenamiento no es válido.
      }
    }
  }
});
