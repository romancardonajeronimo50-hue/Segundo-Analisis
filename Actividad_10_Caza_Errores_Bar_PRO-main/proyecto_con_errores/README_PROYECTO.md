# Proyecto web: Lúmina Rooftop Bar

## Descripción general

**Lúmina Rooftop Bar** es un sitio web moderno para un bar ficticio de alta gama ubicado en Medellín, Colombia. El proyecto fue diseñado como actividad académica de "Caza de Errores" para enseñar diagnóstico y corrección de bugs comunes en desarrollo web.

El sitio presenta:
- Página principal (hero) con propuesta de valor
- Navegación responsiva con menú móvil
- Sección de estadísticas (números destacados)
- Carta de bebidas y tapas con filtros interactivos
- Sección de experiencia y servicios premium
- Formulario de reservas con validaciones
- Diseño responsivo para móvil, tablet y escritorio

## Tecnologías utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño moderno con variables CSS, grid, flexbox y media queries
- **JavaScript vanilla**: Interactividad sin librerías externas
- **SVG**: Imágenes vectoriales optimizadas

No se utilizan frameworks como React, Vue o Vite. El proyecto es 100% vanilla y funciona abriendo `index.html` en cualquier navegador.

## Estructura del proyecto

```
proyecto_con_errores/
├── index.html              # Archivo principal HTML
├── README_PROYECTO.md      # Este archivo
├── css/
│   └── styles.css          # Hoja de estilos principal
├── js/
│   └── app.js              # Interactividad y lógica de negocio
└── assets/                 # Imágenes SVG
    ├── logo-lumina.svg     # Logo del bar
    ├── hero-bar.svg        # Imagen principal (hero)
    ├── gallery-rooftop.svg # Imagen de galería
    ├── cocktail-citrico.svg     # Imagen bebida 1
    ├── cocktail-rojo.svg        # Imagen bebida 2
    └── cocktail-verde.svg       # Imagen bebida 3
```

## Cómo abrir el proyecto

### Opción 1: Con Live Server (Recomendado)

1. Abre la carpeta `proyecto_con_errores/` en Visual Studio Code
2. Haz clic derecho en `index.html`
3. Selecciona **Open with Live Server**
4. El navegador abrirá automáticamente en `http://localhost:5500`

**Ventaja:** Live reload automático. Cambios en archivos se reflejan al guardar.

### Opción 2: Doble clic en index.html

1. Navega a la carpeta `proyecto_con_errores/`
2. Haz doble clic en `index.html`
3. Se abrirá en tu navegador predeterminado

**Desventaja:** Cambios requieren F5 manual para recargar.

### Opción 3: Abrir en navegador desde VS Code

1. Abre `index.html` en VS Code
2. Haz clic derecho → **Open with Default Browser**
3. O copia la ruta local: `file:///C:/ruta/a/index.html` en navegador

## Secciones del sitio

### 1. Header (Navegación)
- Logo interactivo que lleva a inicio
- Menú de navegación: Inicio, Carta, Experiencia, Reservas
- Menú hamburguesa para móvil (se activa en pantallas < 820px)

**Funcionalidad:**
- Enlaces suave con `scroll-behavior: smooth`
- Menú móvil abre/cierra con click
- Se cierra automáticamente al hacer click en enlace
- Se cierra con tecla Escape

### 2. Hero (Sección principal)
- Imagen principal de la terraza del bar
- Headline: "Un bar de altura para noches memorables"
- Descripción breve de la propuesta
- Dos botones CTA: "Reservar mesa" y "Ver carta"

**Validación:**
- Imagen debe cargar correctamente: `assets/hero-bar.svg`
- Botones navegan a secciones correctas
- Responsive: imagen desaparece en móvil para mejor UX

### 3. Estadísticas
- Tres tarjetas con números destacados:
  - 24 cocteles de autor
  - 4.8 calificación promedio
  - 360° vista urbana

### 4. Carta de bebidas
- **Filtros interactivos** (Todos, Cocteles, Sin alcohol, Tapas)
- **Grid de productos** con 6 tarjetas:
  - 2 cocteles
  - 2 bebidas sin alcohol
  - 2 tapas
- Cada tarjeta contiene: imagen, nombre, descripción, precio

**Funcionalidad:**
- Click en filtro muestra/oculta productos
- Solo un filtro activo a la vez (indicado con fondo dorado)
- Transiciones suaves

### 5. Experiencia
- Imagen de galería
- Descripción de servicios premium
- Lista de servicios:
  - DJ set los viernes
  - Degustación los sábados
  - Atardecer con mocktails los domingos
  - Espacio semiprivado
  - Wi-Fi y enchufes
  - Parking validado

### 6. Reservas (Formulario)
- **Campos obligatorios:**
  - Nombre completo (mínimo 2 caracteres)
  - Correo electrónico (formato válido)
  - Teléfono (formato colombiano)
  - Número de personas (1-10)
  - Fecha (igual o posterior a hoy)
  - Hora (requerida)

**Validaciones en tiempo real:**
- Rechaza nombre vacío o < 2 caracteres
- Rechaza email sin estructura válida (user@domain.com)
- Rechaza teléfono sin formato colombiano (3XXXXXXXXX)
- Rechaza personas fuera de rango 1-10
- Rechaza fechas en el pasado
- Rechaza hora vacía

**Confirmación:**
- Muestra mensaje de éxito con datos resumidos
- Guarda última reserva en localStorage
- Limpia formulario automáticamente
- No usa `alert()` (mensajes en el formulario)

### 7. Footer
- Información de copyright
- Dirección ficticia
- Email de contacto

## Funcionalidades principales

### Menú móvil
- Se activa en pantallas menores a 820px
- Botón hamburguesa (☰) al lado del logo
- Abre dropdown con enlaces de navegación
- Se cierra al hacer click en enlace o presionar Escape
- Actualiza atributo `aria-expanded` para accesibilidad

### Filtro de carta
- 4 botones: Todos, Cocteles, Sin alcohol, Tapas
- Click en botón filtra productos por categoría
- Usa atributo `data-category` en productos
- Solo un botón activo a la vez (estilo `.is-active`)

### Validación de formulario
- **Email:** Valida estructura básica (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)
- **Teléfono:** Valida formato colombiano (regex: `/^(\+57|0)?[3](\d{9,10})$/`)
- **Fecha:** Compara con `new Date()` para rechazar pasado
- **Personas:** Valida rango 1-10
- **Mensajes:** Muestra error específico, no genérico

### LocalStorage
- Guarda última reserva válida en `localStorage.setItem('ultima-reserva')`
- Al cargar página, si existe reserva anterior, la muestra como referencia
- Formato: JSON con nombre, correo, teléfono, personas, fecha, hora, timestamp

## Responsive

### Puntos de quiebre

| Dispositivo | Ancho | Cambios |
|---|---|---|
| Móvil | < 820px | Menú hamburguesa, stack 1 columna, fonts más pequeños |
| Tablet | 820px - 1024px | Menú visible, grid 2 columnas |
| Escritorio | > 1024px | Menú completo, grid completo, márgenes amplios |

### Pruebas recomendadas

1. **Abre DevTools:** F12 o Ctrl+Shift+I
2. **Activa Device Toolbar:** Ctrl+Shift+M
3. **Prueba en:**
   - iPhone SE (375px)
   - iPad (768px)
   - Laptop (1366px)
4. **Verifica:**
   - Texto legible
   - Botones clickeables
   - Imágenes cargan
   - Sin scroll horizontal innecesario

## Accesibilidad (WCAG 2.1)

- ✓ Atributos `aria-label` en botones
- ✓ `aria-expanded` en menú móvil
- ✓ `aria-controls` vincula botón con menú
- ✓ `aria-live` en mensajes de formulario
- ✓ `focus-visible` con outlines claros
- ✓ Etiquetas `<label>` asociadas a inputs
- ✓ Atributos `required` en campos obligatorios
- ✓ Estructura semántica: `<header>`, `<main>`, `<section>`, `<footer>`
- ✓ Alto contraste de colores (text readability)
- ✓ Soporte para `prefers-reduced-motion`

## Variables CSS personalizables

```css
:root {
  --bg: #0b0a12;              /* Fondo principal (muy oscuro) */
  --surface: #151320;         /* Superficies (tarjetas) */
  --surface-soft: #211b31;    /* Superficies secundarias */
  --text: #f8f4ea;            /* Texto principal (claro) */
  --muted: #c5bccc;           /* Texto secundario */
  --accent: #f06d5f;          /* Color acento (naranja/coral) */
  --gold: #f6c76b;            /* Color gold (destacados) */
  --radius: 26px;             /* Border radius */
  --shadow: 0 24px 80px rgba(0, 0, 0, .35); /* Sombra */
}
```

## Cómo hacer cambios

### Cambiar colores
Edita valores en `:root` en `css/styles.css`

### Cambiar texto
Edita contenido en `index.html`

### Agregar productos a carta
Duplica bloque `<article class="drink-card">` en sección con `id="menu"`, actualiza:
- `data-category`
- `src` imagen
- `alt` descripción
- Contenido (nombre, descripción, precio)

### Cambiar validaciones de formulario
Edita objeto `validators` en `js/app.js`

## Pruebas recomendadas

### Prueba funcional checklist

- [ ] Imagen principal carga correctamente
- [ ] Navegación: todos los enlaces van a la sección correcta
- [ ] Menú móvil: abre, cierra, se cierra al click de enlace
- [ ] Menú móvil: cierra con Escape
- [ ] Filtros: solo uno activo a la vez
- [ ] Filtros: productos se muestran/ocultan correctamente
- [ ] Formulario: rechaza nombre vacío
- [ ] Formulario: rechaza email inválido
- [ ] Formulario: rechaza teléfono inválido
- [ ] Formulario: rechaza fecha pasada
- [ ] Formulario: rechaza personas fuera de 1-10
- [ ] Formulario: muestra confirmación con datos
- [ ] LocalStorage: guarda última reserva
- [ ] Responsivo: se ve bien en móvil (375px)
- [ ] Responsivo: se ve bien en tablet (768px)
- [ ] Responsivo: se ve bien en escritorio (1366px)
- [ ] Consola: sin errores críticos
- [ ] Accesibilidad: focus visible en elementos interactivos

### Prueba de consola

```javascript
// Abrir consola F12 > Console

// Verificar elemento del menú
document.querySelector('.menu-toggle')

// Verificar formulario
document.querySelector('#reserva-form')

// Verificar filtros
document.querySelectorAll('.filtro-chip')

// Verificar productos
document.querySelectorAll('.drink-card')

// Ver localStorage
localStorage.getItem('ultima-reserva')
```

## Errores comunes durante desarrollo

| Error | Causa | Solución |
|---|---|---|
| Imagen no carga | Ruta incorrecta | Verifica que `assets/hero-bar.svg` existe |
| Menú no abre | Selector incorrecto | Asegúrate que es `#main-nav` |
| Filtros no funcionan | Clase typo | Verifica `.filtro-chip` (no `.filter-chip`) |
| Validación no funciona | ID incorrecto | Usa `#reserva-form` (no `#reservaForm`) |
| Estilos no aplican | Selector CSS typo | Comprueba selectors en styles.css |

## Referencias

- [MDN Web Docs](https://developer.mozilla.org/) - Documentación HTML/CSS/JS
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) - Accesibilidad
- [CSS Variables Reference](https://developer.mozilla.org/es/docs/Web/CSS/--*) - Variables CSS
- [Form Validation](https://developer.mozilla.org/es/docs/Web/HTML/Elemento/input#validación) - Validación nativa

## Licencia

Proyecto académico. Libre para uso educativo. No se permite uso comercial.

---

**Versión:** 2.0  
**Última actualización:** 2026  
**Estado:** Completamente funcional y documentado
