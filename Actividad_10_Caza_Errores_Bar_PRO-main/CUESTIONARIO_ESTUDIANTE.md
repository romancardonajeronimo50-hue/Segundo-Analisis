# Cuestionario de la actividad

Responde con tus propias palabras. Puedes apoyarte en el proyecto, la consola del navegador y tu bitácora de corrección.

## Parte 1: Reconocimiento de errores

1. ¿Qué errores visuales identificaste al abrir por primera vez el sitio web?

**Respuesta modelo:**  
La imagen principal no cargaba (mostraba un ícono de imagen rota), los enlaces de navegación no funcionaban correctamente, el menú móvil no respondía al click, los filtros de la carta no mostraban/ocultaban productos, y el formulario no mostraba mensajes de validación claros.

2. ¿Qué errores aparecieron en la consola del navegador?

**Respuesta modelo:**  
Errores como "Cannot read property 'addEventListener' of null", indicando que los selectores de JavaScript no encontraban los elementos del DOM porque los nombres no coincidían. Por ejemplo, buscaba `.nav-toggle` pero el elemento tenía clase `.menu-toggle`.

3. ¿Qué diferencia hay entre un error de HTML, un error de CSS y un error de JavaScript?

**Respuesta modelo:**  
- **Error HTML**: afecta la estructura y semántica; puede romper referencias (IDs, nombres de archivo)
- **Error CSS**: afecta la visualización pero no la funcionalidad; estilos no se aplican o apuntan a selectores inexistentes
- **Error JavaScript**: rompe la interactividad; causa fallos en la consola cuando el código no encuentra elementos o no puede ejecutar funciones

4. ¿Por qué una imagen puede no cargar aunque el archivo exista dentro del proyecto?

**Respuesta modelo:**  
La ruta en el atributo `src` es incorrecta. Por ejemplo, si escribes `src="assets/hero-rooftop.svg"` pero el archivo real es `hero-bar.svg`, el navegador no lo encontrará. También puede ocurrir si usas rutas absolutas en lugar de relativas.

5. ¿Qué puede pasar si el nombre de una clase en HTML no coincide con el selector escrito en CSS?

**Respuesta modelo:**  
El CSS no se aplicará a ese elemento. Por ejemplo, si en HTML escribes `class="drink-cardd"` pero en CSS escribes `.drink-card`, los estilos de tarjeta no afectarán al elemento porque el selector no coincide. El navegador buscará elementos con clase `drink-card` pero solo encuentra `drink-cardd`.

## Parte 2: Diagnóstico técnico

6. ¿Qué herramienta del navegador usaste para revisar los errores?

**Respuesta modelo:**  
La Consola del navegador (F12 o Ctrl+Shift+I), especialmente el panel de "Console" que muestra errores de JavaScript en rojo. También usé el inspector de elementos (pestaña "Elements") para verificar si los atributos `id` y `class` coincidían entre HTML y CSS/JS.

7. ¿Cómo verificaste si una ruta de imagen, CSS o JavaScript estaba bien escrita?

**Respuesta modelo:**  
Usé Ctrl+F para buscar el nombre del archivo en la carpeta `assets/`. En la consola, si la imagen no cargaba, aparecía un error 404. Para CSS y JS, verifiqué que las rutas en `<link>` y `<script>` fueran correctas comparándolas con la estructura de carpetas real del proyecto.

8. ¿Cómo comprobaste si los estilos CSS se estaban aplicando correctamente?

**Respuesta modelo:**  
Inspeccioé los elementos con F12, pestaña "Inspector". Busqué si el selector CSS coincidía con las clases e IDs del HTML. Si un elemento no tenía estilos, revisaba si el selector existía en CSS, si la clase/ID estaba bien escrita, o si había otro selector que lo sobreescribía.

9. ¿Qué significa que JavaScript devuelva un error relacionado con `null`?

**Respuesta modelo:**  
Significa que `document.querySelector()` o `document.querySelectorAll()` no encontró el elemento. Por ejemplo, si buscas `querySelector('.menu-toggle')` pero el HTML tiene `class="nav-toggle"`, el resultado es `null`, y al intentar agregar un listener de eventos a `null`, falla con error "Cannot read property 'addEventListener' of null".

10. ¿Por qué es importante revisar los identificadores `id`, las clases y los atributos `data-*`?

**Respuesta modelo:**  
Porque HTML, CSS y JavaScript deben comunicarse a través de estos identificadores. Si en HTML escribes `id="reservaForm"` pero en JavaScript buscas `#reserva-form`, no se conectan. Los atributos `data-*` son especialmente importantes porque guardan información que el JavaScript necesita para filtrar, validar o procesar datos.

## Parte 3: Corrección y pruebas

11. Describe tres errores que corregiste y explica cómo los solucionaste.

**Respuesta modelo:**

- **Error 1 - Imagen rota (HTML)**: El atributo `src` apuntaba a `assets/hero-rooftop.svg`, pero el archivo real es `hero-bar.svg`. Lo verifiqué revisando la carpeta `assets/`. Lo corregí cambiando `src="assets/hero-rooftop.svg"` por `src="assets/hero-bar.svg"`. Después, recargué el navegador y la imagen apareció.

- **Error 2 - Enlaces inconsistentes (HTML)**: El navegador tenía `href="#reservass"` (con doble 's'), pero la sección era `id="reservas"`. Cambié el href a `#reservas` para que coincidiera. Probé haciendo click en el enlace y verificé que la página se desplazaba a la sección correcta.

- **Error 3 - Selector de JavaScript incorrecto (JS)**: El código buscaba `querySelector('.nav-toggle')` pero el botón en HTML tenía `class="menu-toggle"`. Cambié el selector a `querySelector('.menu-toggle')`. Después, probé el menú móvil en pantalla pequeña (F12 > Device Toolbar) y el botón abrió/cerró correctamente.

12. ¿Qué pruebas realizaste después de corregir el código?

**Respuesta modelo:**  
Después de cada corrección, recargué la página en el navegador (F5) para forzar la recarga de archivos. Verifiqué que no había nuevos errores en la consola. Revisé el elemento visual o funcional afectado. Por ejemplo, si corregía un selector de CSS, inspeccionaba el elemento para confirmar que el estilo ahora se aplicaba.

13. ¿Cómo verificaste que el formulario de reservas funcionaba correctamente?

**Respuesta modelo:**  
Completé el formulario con datos válidos (nombre, correo válido, teléfono colombiano, fecha futura, hora). Hice clic en "Confirmar reserva" y verifiqué que mostraba un mensaje de confirmación. Luego probé con datos inválidos (correo sin @, teléfono incorrecto, fecha pasada) para asegurar que rechazaba entradas malas y mostraba mensajes de error específicos. Revisé que los mensajes aparecían en el elemento `#mensaje-formulario` sin usar `alert()`.

14. ¿Qué comprobaste en la versión responsive o en pantalla pequeña?

**Respuesta modelo:**  
Abrí F12 (DevTools), activé el "Device Toolbar" (Ctrl+Shift+M) y cambié a dispositivo móvil (375px). Verifiqué que el menú de navegación pasaba a un botón hamburguesa, que el botón abría un menú dropdown, que el menú se cerraba al hacer clic en un enlace, y que los filtros y formulario seguían siendo funcionales en pantalla pequeña. También probé en tablet (768px) para asegurar que todo se veía bien.

15. ¿Qué evidencia demuestra que el sitio quedó funcionando mejor que al inicio?

**Respuesta modelo:**  
Comparando las capturas antes y después: al inicio, la imagen no cargaba y la consola mostraba errores; después, la imagen carga, la consola está limpia, todos los enlaces funcionan, los filtros responden, el formulario valida y muestra confirmación, y el menú móvil abre/cierra sin problemas.

## Parte 4: Reflexión

16. ¿Cuál fue el error más difícil de encontrar? ¿Por qué?

**Respuesta modelo:**  
El error de `id="menú"` vs `#menu` fue engañoso porque visualmente el enlace funciona (navega), pero hay una inconsistencia entre la sección HTML y los estilos CSS. No apareció en la consola porque no es un error JavaScript, sino una desconexión entre capas. Lo encontré buscando manualmente en el código y comparando IDs con enlaces.

17. ¿Qué aprendiste sobre la relación entre HTML, CSS y JavaScript?

**Respuesta modelo:**  
Que los tres lenguajes dependen mucho uno del otro. HTML define la estructura y los identificadores (id, class, data-*). CSS toma esos identificadores y aplica estilos. JavaScript toma esos mismos identificadores para encontrar elementos y agregarles comportamiento. Si uno de los identificadores es incorrecto, rompe toda la cadena. No son independientes, son interdependientes.

18. ¿Por qué es importante documentar los errores y soluciones?

**Respuesta modelo:**  
Para dejar un registro de qué se rompió, por qué se rompió y cómo se arregló. Esto es útil cuando trabajas en equipo (otros desarrolladores entienden qué ya está fijo), cuando revisas tu propio código meses después (recordar el contexto), y para aprender patrones: "la próxima vez me fijaré en typos en nombres de clases e IDs".

19. ¿Qué buenas prácticas aplicarías en tu próximo proyecto web?

**Respuesta modelo:**  
- Usar nombres claros y consistentes para clases e IDs (evitar typos, usar snake-case o kebab-case)
- Abrir la consola desde el inicio para ver errores temprano
- Probar cada funcionalidad conforme la agrego (no esperar al final)
- Usar el inspector de elementos para verificar que los selectores coincidan
- Validar rutas de archivos y comprobar que existen
- Documentar cambios mientras trabajo, no al final

20. ¿Cómo puede ayudarte esta actividad cuando desarrolles un proyecto real?

**Respuesta modelo:**  
Me enseñó a ser más cuidadoso con los detalles (typos, consistencia de nombres). Ahora sé que los errores no son visibles si no sé dónde buscar (consola, inspector). En un proyecto real, evitaré perder horas en bugs simples porque ya practiqué cómo diagnosticarlos. También aprendí la importancia de pruebas manuales (no confío solo en que "debería funcionar", lo pruebo). Por último, documentar será mi hábito desde el inicio, no un extra al final.
