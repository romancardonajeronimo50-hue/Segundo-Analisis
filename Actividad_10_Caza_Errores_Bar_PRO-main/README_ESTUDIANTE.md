# Actividad de aprendizaje 10: Caza errores

## Proyecto: Lúmina Rooftop Bar

Vas a trabajar con un sitio web ficticio de un bar premium llamado **Lúmina Rooftop Bar**. El sitio tiene un diseño visual moderno, carta de bebidas y tapas, sección de experiencia, sección de estadísticas y un formulario de reservas completamente funcional. 

**Sin embargo**, el proyecto contiene errores intencionales en HTML, CSS y JavaScript que afectan la experiencia del usuario y la funcionalidad del sitio.

Tu misión es:
1. Abrir el proyecto y probarlo en el navegador
2. Encontrar y diagnosticar cada error usando la consola del navegador
3. Corregir los errores sin romper la estructura existente
4. Documentar cada corrección de forma técnica
5. Validar que el sitio funcione correctamente después de cada corrección

## Objetivo de la actividad

Identificar, diagnosticar y corregir errores frecuentes en HTML, CSS y JavaScript aplicando buenas prácticas de desarrollo web, pruebas en navegador, revisión de consola del navegador y documentación técnica del proceso.

## Archivos del proyecto

```
proyecto_con_errores/
├── index.html              # Estructura HTML del sitio
├── css/styles.css          # Estilos visuales
├── js/app.js               # Interactividad, filtros y formulario
└── assets/                 # Imágenes SVG del proyecto
    ├── logo-lumina.svg
    ├── hero-bar.svg
    ├── cocktail-citrico.svg
    ├── cocktail-rojo.svg
    ├── cocktail-verde.svg
    └── gallery-rooftop.svg
```

## Paso a paso de trabajo

### 1. Abrir el proyecto en Visual Studio Code

1. Descomprime el ZIP entregado por el docente.
2. Abre Visual Studio Code.
3. Usa **Archivo > Abrir carpeta** (Ctrl+K Ctrl+O) o **File > Open Folder**.
4. Selecciona la carpeta raíz de la actividad: `Actividad_10_Caza_Errores_Bar_PRO-main`
5. Explora la estructura de carpetas en el panel izquierdo.

### 2. Ejecutar el proyecto en el navegador

**Opción A: Con Live Server (recomendado)**
1. Haz clic derecho en `proyecto_con_errores/index.html`
2. Selecciona **Open with Live Server**
3. El navegador se abrirá automáticamente

**Opción B: Sin Live Server**
1. Abre `proyecto_con_errores/index.html` con un clic derecho
2. Selecciona **Abrir con > Google Chrome** (o tu navegador predeterminado)

### 3. Abrir la consola del navegador

1. Presiona **F12** o **Ctrl+Shift+I** (Windows) / **Cmd+Shift+I** (Mac)
2. Ve a la pestaña **Console** (Consola)
3. Observa si hay errores en rojo

### 4. Revisar visualmente el sitio

- ¿La imagen principal carga correctamente?
- ¿Los enlaces de navegación funcionan y llevan a la sección correcta?
- ¿El menú móvil abre y cierra en pantalla pequeña?
- ¿Los filtros de carta funcionan al hacer clic?
- ¿El formulario muestra mensaje de error o confirmación?
- ¿El diseño se ve profesional y responsivo?

### 5. Identificar y anotar los errores

Prueba cada funcionalidad y completa tu `PLANTILLA_BITACORA_CORRECCION.md` con:
- Número del error
- Archivo afectado (HTML, CSS o JS)
- Error encontrado (con nombre exacto)
- Diagnóstico: por qué ocurre
- Corrección: cómo lo solucionaste
- Prueba: cómo verificaste que funcionó
- Resultado: ¿funcionó?

### 6. Corregir errores en VS Code

1. Abre el archivo correspondiente
2. Localiza la línea con el error (usa Ctrl+F para buscar)
3. Corrige el error de forma precisa
4. Guarda el archivo (Ctrl+S)
5. Regresa al navegador y recarga la página (F5)
6. Verifica que el error esté resuelto

### 7. Registrar evidencias

Toma capturas de pantalla que muestren:
- El error antes de corregir
- La consola con el mensaje de error
- El código corregido en VS Code
- El sitio funcionando después de la corrección

## Errores frecuentes a buscar

- Nombres de archivos mal escritos en atributos `src`
- IDs inconsistentes entre HTML y CSS/JS (ej: `#menú` vs `#menu`)
- Clases mal escritas (ej: `drink-cardd` vs `drink-card`)
- Selectores de CSS o JavaScript que apunten a elementos inexistentes
- Variables CSS que no están definidas
- Consultas de medios con typos (ej: `max-widh` en lugar de `max-width`)
- Validación de formularios incompleta
- Falta de atributos `required`, `aria-label`, `aria-expanded`

## Validaciones del formulario

El formulario debe validar:
- ✓ Nombre: no vacío y mínimo 2 caracteres
- ✓ Correo: formato válido (ejemplo@dominio.com)
- ✓ Teléfono: formato colombiano válido
- ✓ Número de personas: entre 1 y 10
- ✓ Fecha: igual o posterior a hoy
- ✓ Hora: obligatoria

## Responsividad

Prueba el sitio en diferentes tamaños de pantalla:
- **Móvil**: 375px (iPhone SE)
- **Tablet**: 768px (iPad)
- **Escritorio**: 1024px o mayor

Usa **F12 > Device Toolbar** (Ctrl+Shift+M) para ver vistas responsivas.

## Entrega final

Cuando termines las correcciones, entrega:

1. **Proyecto corregido**: carpeta `proyecto_con_errores/` sin errores
2. **Bitácora técnica**: `PLANTILLA_BITACORA_CORRECCION.md` completada con todos los errores
3. **Evidencias**: capturas en `PLANTILLA_EVIDENCIAS.md` con antes/después
4. **Cuestionario**: `CUESTIONARIO_ESTUDIANTE.md` respondido completamente
5. **Mapa mental/notas**: Según lo solicitado en `GUIA_MAPA_MENTAL_NOTAS.md`

## Recomendaciones

- No copies soluciones: diagnostica y corrige por tu cuenta
- Documenta cada paso mientras avanzas
- Usa la consola del navegador como tu herramienta principal de diagnóstico
- Prueba cada corrección inmediatamente
- Mantén la estructura original del proyecto
- No agregues funcionalidades nuevas a menos que lo pida el docente
- Si algo no entiendes, revisa la documentación o pregunta al docente

¡Adelante con la actividad!

### 4. Revisar la consola

En Google Chrome:

1. Presiona `F12` o clic derecho > **Inspeccionar**.
2. Abre la pestaña **Console** o **Consola**.
3. Anota los errores que aparezcan.
4. Relaciona cada error con el archivo que lo produce.

### 5. Corregir el código

Corrige los errores en:

- `index.html`
- `css/styles.css`
- `js/app.js`

No borres secciones completas sin justificar. La idea es diagnosticar y corregir, no reconstruir todo desde cero.

### 6. Documentar el proceso

Completa la plantilla `PLANTILLA_BITACORA_CORRECCION.md` con:

- Error encontrado.
- Archivo afectado.
- Diagnóstico.
- Corrección aplicada.
- Evidencia.
- Resultado final.

### 7. Resolver el cuestionario

Responde el archivo `CUESTIONARIO_ESTUDIANTE.md`.

### 8. Crear mapa mental, mapa conceptual o notas técnicas

Usa la guía `GUIA_MAPA_MENTAL_NOTAS.md` para organizar los errores encontrados y las soluciones.

## Entregables

Debes entregar en Moodle:

1. Carpeta del proyecto corregido en formato `.zip`.
2. Bitácora de corrección diligenciada.
3. Cuestionario resuelto.
4. Mapa mental, mapa conceptual o notas técnicas.
5. Evidencias de prueba:
   - Captura del proyecto antes de corregir.
   - Captura del proyecto corregido.
   - Captura de la consola antes o durante el diagnóstico.
   - Captura de la consola final sin errores críticos.
   - Captura del código corregido en VS Code.

## Recomendación de trabajo

Trabaja con orden. Corrige un error a la vez, guarda los cambios y vuelve a probar en el navegador. Si cambias muchas cosas al mismo tiempo, será más difícil saber qué funcionó y qué generó un nuevo problema.
