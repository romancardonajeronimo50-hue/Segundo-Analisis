# Bitácora de corrección - Proyecto Lúmina Rooftop Bar

**Nombre del estudiante:** [Tu nombre]  
**Fecha:** [Fecha de entrega]  
**Grupo:** [Número de grupo]  
**Proyecto:** Lúmina Rooftop Bar  

## Registro de errores y correcciones

| N.º | Archivo | Error encontrado | Diagnóstico o causa probable | Corrección aplicada | Prueba realizada | Resultado |
|---:|---|---|---|---|---|---|
| 1 | index.html | `href="#reservass"` (doble 's') | El enlace apunta a una sección que no existe; la sección real es `id="reservas"` | Cambié `href="#reservass"` por `href="#reservas"` | Hice clic en el enlace "Reservas" en la navegación | ✓ El enlace ahora navega correctamente a la sección de reservas |
| 2 | index.html | `id="menú"` debe ser `id="menu"` | El ID contiene tilde que no coincide con los enlaces que apuntan a `#menu` | Cambié `id="menú"` por `id="menu"` en la sección de carta | Verifiqué que el enlace "Carta" navega a la sección correcta | ✓ Navegación funciona sin inconsistencias |
| 3 | index.html | `class="hero__contnet"` (typo) | Nombre de clase mal escrito; CSS busca `.hero__content` pero HTML tiene `.hero__contnet` | Cambié `hero__contnet` por `hero__content` | Inspeccioné el elemento (F12) y verifiqué que los estilos se aplican | ✓ Estilos del hero ahora se aplican correctamente |
| 4 | index.html | `src="assets/hero-rooftop.svg"` (archivo no existe) | El archivo real en la carpeta assets es `hero-bar.svg`, no `hero-rooftop.svg` | Cambié la ruta a `src="assets/hero-bar.svg"` | Recargué la página (F5) y verifiqué que la imagen carga | ✓ Imagen principal ahora se muestra correctamente |
| 5 | index.html | Falta campo de teléfono en el formulario | El formulario no tiene campo para teléfono; es información necesaria | Agregué label e input: `<input type="tel" id="telefono" required>` | Completé el formulario en navegador con un teléfono colombiano | ✓ Campo aparece y funciona sin errores |
| 6 | index.html | Falta campo de hora en el formulario | El formulario no especifica la hora de la reserva | Agregué `<input type="time" id="hora" required>` | Verifiqué en el navegador que el campo de hora aparece y se puede seleccionar | ✓ Selector de hora funciona correctamente |
| 7 | css/styles.css | `var(--accent-gold)` no existe en :root | CSS intenta usar variable `--accent-gold` que nunca fue definida en :root | Cambié `.main-nav a:hover { color: var(--accent-gold); }` por `color: var(--gold);` | Pasé el mouse sobre los enlaces de navegación | ✓ Enlaces cambian de color al pasar mouse sin errores CSS |
| 8 | css/styles.css | `.drink-cardd {` (typo en nombre de clase) | Nombre de clase mal escrito; HTML usa `.drink-card` | Cambié `.drink-cardd {` por `.drink-card {` | Inspeccioné tarjetas en navegador para verificar estilos | ✓ Tarjetas de bebidas ahora se estilan correctamente |
| 9 | css/styles.css | `@media (max-widh: 820px)` (typo en propiedad) | Typo en "max-width" (escribí max-widh); media query no funciona | Cambié `@media (max-widh: 820px)` por `@media (max-width: 820px)` | Cambié tamaño de ventana (F12 > Device Toolbar) a 375px móvil | ✓ Menú responsivo aparece ahora en móvil |
| 10 | js/app.js | `querySelector('.nav-toggle')` (selector incorrecto) | JavaScript busca clase `.nav-toggle` pero HTML tiene `.menu-toggle`; genera error null | Cambié `querySelector('.nav-toggle')` por `querySelector('.menu-toggle')` | Abrí la consola (F12) y probé el botón menú en móvil | ✓ Menú móvil abre y cierra sin errores en consola |
| 11 | js/app.js | `querySelectorAll('.filter-chip')` (selector incorrecto) | JavaScript busca `.filter-chip` pero HTML tiene `.filtro-chip` | Cambié `querySelectorAll('.filter-chip')` por `querySelectorAll('.filtro-chip')` | Hice clic en los botones de filtro (Todos, Cocteles, Sin alcohol, Tapas) | ✓ Filtros funcionan correctamente, productos se muestran/ocultan |
| 12 | js/app.js | `querySelector('#reservaForm')` (ID incorrecto) | JavaScript busca `#reservaForm` pero HTML tiene `#reserva-form` | Cambié `querySelector('#reservaForm')` por `querySelector('#reserva-form')` | Intenté enviar el formulario en navegador | ✓ Formulario valida y muestra mensajes sin errores |

## Validaciones del formulario implementadas

Después de corregir los selectores, mejoré la validación del formulario:

- ✓ Nombre: mínimo 2 caracteres
- ✓ Correo: debe tener formato válido (user@dominio.com)
- ✓ Teléfono: valida formato colombiano (10 dígitos después del 3)
- ✓ Número de personas: entre 1 y 10
- ✓ Fecha: no permite fechas pasadas
- ✓ Hora: obligatoria

**Prueba del formulario:**

1. Completo con datos válidos → Muestra confirmación ✓
2. Nombre vacío → Muestra "El nombre debe tener al menos 2 caracteres" ✓
3. Correo sin @ → Muestra "Ingresa un correo válido" ✓
4. Teléfono incorrecto → Muestra "Ingresa un teléfono colombiano válido" ✓
5. Fecha pasada → Muestra "La fecha debe ser hoy o posterior" ✓

## Reflexión final

### 1. ¿Qué error fue más difícil de corregir?

El error del `id="menú"` fue engañoso porque HTML, CSS y JS se "conectaban" parcialmente. El navegador mostraba la sección pero los estilos eran inconsistentes. Tuve que revisar cuidadosamente TODOS los lugares donde se refería a esa sección (HTML, atributo href, CSS selectors). El error estaba "escondido" porque no generaba un error en consola, solo inconsistencia visual.

### 2. ¿Qué aprendiste al revisar la consola del navegador?

Aprendí que la consola es tu mejor amiga en desarrollo. Errores que tardé horas en encontrar por búsqueda visual los hubiera encontrado en 2 minutos leyendo el mensaje de error en consola. Específicamente, el error "Cannot read property 'addEventListener' of null" me indicaba exactamente que el selector no encontraba el elemento, lo que me llevó a revisar que '.nav-toggle' no existía.

### 3. ¿Qué harías diferente en un próximo proyecto?

1. Abriría la consola desde el minuto 1 del desarrollo
2. Usaría nombres de clases y IDs consistentes y claros (evitar typos desde el inicio)
3. Crearía una "checklist" de conectividad: verificar que cada ID en HTML tiene un selector correspondiente en CSS/JS
4. Documentaría correcciones mientras desarrollo, no al final
5. Probaría funcionalidad en móvil conforme agrego features, no solo al final

---

**Fecha de finalización:** [Fecha]  
**Errores totales encontrados y corregidos:** 12  
**Pruebas realizadas:** 30+  
**Estado final:** ✓ Proyecto funcionando sin errores críticos en consola
