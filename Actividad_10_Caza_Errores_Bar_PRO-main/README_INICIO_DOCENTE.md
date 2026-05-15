# Actividad 10 - Caza errores: Lúmina Rooftop Bar

## Propósito

Este paquete contiene una actividad práctica para la sección **Errores frecuentes en HTML, CSS y JavaScript; diagnóstico, corrección y documentación** de la Unidad 2. La actividad está diseñada para que el estudiante abra un proyecto web en Visual Studio Code, lo ejecute en el navegador, encuentre errores intencionales, los corrija aplicando pensamiento crítico y buenas prácticas, y documente el proceso de forma técnica y reflexiva.

## Descripción de la actividad

Los estudiantes recibirán un sitio web funcional pero con **errores intencionales** en HTML, CSS y JavaScript. Estos errores causarán:
- Imágenes que no cargan
- Enlaces internos que no funcionan
- Estilos rotos o mal aplicados
- Funcionalidades no operativas (menú móvil, filtros, formulario)
- Mensajes de error en la consola del navegador

**El objetivo es que los estudiantes**:
1. Identifiquen cada error mediante pruebas manuales y revisión de consola
2. Diagnostiquen la causa raíz de cada problema
3. Corrijan el código de forma precisa y ordenada
4. Verifiquen que cada corrección funcione
5. Documenten el proceso de forma académica y técnica

## Contenido del paquete entregado a estudiantes

```
Actividad_10_Caza_Errores_Bar_PRO-main/
├── README_ESTUDIANTE.md                          # Guía detallada para el estudiante
├── CUESTIONARIO_ESTUDIANTE.md                    # 20 preguntas de reflexión técnica
├── GUIA_MAPA_MENTAL_NOTAS.md                     # Referencia de conceptos clave (NO modificar)
├── PLANTILLA_BITACORA_CORRECCION.md              # Para documentar errores y soluciones
├── PLANTILLA_EVIDENCIAS.md                       # Para pegar capturas de antes/después
├── RUBRICA_EVALUACION.md                         # Criterios de evaluación
├── INSTRUCCIONES_GIT_ESTUDIANTES.md              # Cómo subir a repositorio (opcional)
├── .gitignore                                    # Configuración de Git
│
└── proyecto_con_errores/                         # PROYECTO CON ERRORES INTENCIONALES
    ├── index.html                                # HTML con 5+ errores
    ├── css/
    │   └── styles.css                            # CSS con 3+ errores
    ├── js/
    │   └── app.js                                # JS con 4+ errores
    ├── assets/                                   # Imágenes SVG
    │   ├── logo-lumina.svg
    │   ├── hero-bar.svg
    │   ├── cocktail-citrico.svg
    │   ├── cocktail-rojo.svg
    │   ├── cocktail-verde.svg
    │   └── gallery-rooftop.svg
    └── README_PROYECTO.md                        # Descripción del proyecto web
```

## Errores intencionales incluidos

### HTML (5 errores)
- ✗ Enlace de navegación: `href="#reservass"` (debe ser `#reservas`)
- ✗ ID de sección: `id="menú"` (debe ser `id="menu"`)
- ✗ Clase typo: `class="hero__contnet"` (debe ser `hero__content`)
- ✗ Imagen rota: `src="assets/hero-rooftop.svg"` (archivo no existe; debe ser `hero-bar.svg`)
- ✗ Campos faltantes: teléfono y hora no están en el formulario
- ✗ Falta de atributos: `aria-expanded`, `aria-controls`, `required`, `aria-live`

### CSS (3 errores)
- ✗ Variable inexistente: `.main-nav a:hover { color: var(--accent-gold); }` (no existe)
- ✗ Clase typo: `.drink-cardd {` (debe ser `.drink-card`)
- ✗ Media query typo: `@media (max-widh: 820px)` (debe ser `max-width`)
- ✗ Falta: focus-visible, hover states, prefers-reduced-motion, estilos responsive mejorados

### JavaScript (4 errores)
- ✗ Selector typo: `querySelector('.nav-toggle')` (debe ser `.menu-toggle`)
- ✗ Selector typo: `querySelectorAll('.filter-chip')` (debe ser `.filtro-chip`)
- ✗ Selector typo: `querySelector('#reservaForm')` (debe ser `#reserva-form`)
- ✗ Validación incompleta: falta validar email, teléfono, fecha, hora
- ✗ Falta: manejo de null, cierre de menú con Escape, localStorage

## Instrucciones para el docente

### Antes de entregar a estudiantes

1. **Verifica los archivos**:
   - Asegúrate de que `proyecto_con_errores/` contiene todos los archivos
   - Los assets están presentes en `proyecto_con_errores/assets/`
   - El archivo `GUIA_MAPA_MENTAL_NOTAS.md` NO será modificado por estudiantes

2. **Considera la entrega**:
   - Por correo: comprime `Actividad_10_Caza_Errores_Bar_PRO-main.zip`
   - Por Moodle: sube como Assignment, especifica entrega de carpeta completa
   - Por Drive compartido: proporciona acceso de vista previa primero

3. **Comunica a estudiantes**:
   - No deben borrar carpetas ni archivos del paquete
   - Deben trabajar dentro de `proyecto_con_errores/`
   - La solución está en corregir, no en reescribir todo
   - El tiempo estimado es **4-6 horas** de trabajo autónomo

### Durante la entrega

1. **Aceptar**:
   - Carpeta `proyecto_con_errores/` funcional al 100%
   - `PLANTILLA_BITACORA_CORRECCION.md` con mínimo 10 correcciones documentadas
   - `PLANTILLA_EVIDENCIAS.md` con capturas antes/después
   - `CUESTIONARIO_ESTUDIANTE.md` completamente respondido
   - `RUBRICA_EVALUACION.md` como referencia de criterios

2. **No aceptar**:
   - Proyecto sin corregir o con errores críticos pendientes
   - Documentación vacía o incompleta
   - Archivos no solicitados o adicionales innecesarios
   - Código con comentarios "copiar/pegar" sin evidencia de comprensión

### Evaluación usando la rúbrica

Usa `RUBRICA_EVALUACION.md` para evaluar:
- **Diagnóstico de errores** (20%): Comprensión técnica clara
- **Corrección del código** (35%): Precisión y sin romper lo existente
- **Pruebas y evidencias** (15%): Validación visual y de consola
- **Bitácora técnica** (20%): Documentación clara y completa
- **Cuestionario** (10%): Reflexión propia

## Guía rápida de revisión para el docente

1. **Revisar proyecto corregido** (5 min):
   - Abre `proyecto_con_errores/index.html` con Live Server
   - Verifica que imagen principal carga
   - Haz clic en cada enlace de navegación
   - Prueba filtros de carta
   - Completa formulario con datos válidos e inválidos
   - Verifica responsive en móvil

2. **Revisar bitácora** (5 min):
   - Al menos 10 errores documentados
   - Cada error tiene: archivo, diagnóstico, corrección, prueba
   - Lenguaje técnico apropiado

3. **Revisar evidencias** (3 min):
   - Mínimo 4 capturas: error, consola, código corregido, funcionando

4. **Revisar cuestionario** (5 min):
   - Respuestas propias (no copiar/pegar genérico)
   - Vocabulario técnico apropiado
   - Referencias específicas al proyecto

**Tiempo total de revisión**: ~20 minutos por estudiante

## Criterios de aprobación

✓ Proyecto sin errores críticos  
✓ Mínimo 8 correcciones documentadas  
✓ Evidencias de antes y después  
✓ Respuestas reflexivas en cuestionario  
✓ Bitácora clara y técnica  

## Extensiones posibles

Si algunos estudiantes terminan rápido, pide que:
1. Agreguen 2-3 productos más a la carta
2. Mejoren el diseño visual (sombras, animaciones)
3. Implementen un botón "scroll to top"
4. Creen un segundo formulario o modal
5. Documenten el proceso con commits en Git

## Archivos NO editables por estudiantes

**Protegidos para asegurar validez académica**:
- `GUIA_MAPA_MENTAL_NOTAS.md` (referencia de conceptos)
- `RUBRICA_EVALUACION.md` (criterios de evaluación)

Estos archivos pueden ser revisados por estudiantes pero no deben ser modificados.

---

**Versión**: 1.0  
**Última actualización**: 2026  
**Estado**: Listo para distribución

4. Solicitar como entrega:
   - ZIP del proyecto corregido.
   - Bitácora de corrección.
   - Cuestionario resuelto.
   - Mapa mental, mapa conceptual o notas técnicas.
   - Evidencias en capturas: antes, después, consola y código.

## Resultado de aprendizaje esperado

El estudiante ejecuta y adapta código, reproduce y modifica fragmentos, realiza pruebas, corrige errores frecuentes en HTML, CSS y JavaScript, y documenta técnicamente las soluciones aplicadas.
