# Instrucciones para versionar con Git (Opcional)

Estas instrucciones son **opcionales**. Solo síguelas si tu docente te pide subir la tarea a un repositorio de GitHub.

## Requisitos previos

1. Tener Git instalado en tu computador
   - **Windows**: Descarga desde [git-scm.com](https://git-scm.com)
   - **Mac**: `brew install git` o descarga desde git-scm.com
   - **Linux**: `sudo apt install git` (Debian/Ubuntu)

2. Tener una cuenta en [GitHub.com](https://github.com)

3. Haber completado las correcciones del proyecto

## Paso a paso

### 1. Configurar Git (solo la primera vez)

Abre la terminal y ejecuta:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@example.com"
```

Reemplaza con tu nombre y correo real.

### 2. Inicializar repositorio local

Abre la terminal dentro de la carpeta del proyecto:

```bash
cd ruta/a/Actividad_10_Caza_Errores_Bar_PRO-main
```

Luego inicializa Git:

```bash
git init
```

Esto crea una carpeta oculta `.git` que almacena el historial de cambios.

### 3. Verificar estado

```bash
git status
```

Esto muestra qué archivos han sido modificados. Deberías ver en rojo:
- `proyecto_con_errores/` (carpeta)
- Archivos .md que editaste
- Otros archivos modificados

### 4. Agregar archivos

Para agregar todos los cambios:

```bash
git add .
```

Para agregar solo archivos específicos:

```bash
git add proyecto_con_errores/
git add *.md
```

Para verificar que se agregaron:

```bash
git status
```

Ahora los archivos deben verse en verde.

### 5. Crear commit

```bash
git commit -m "Actividad 10: Caza errores - Proyecto Lúmina corregido"
```

El mensaje debe ser descriptivo. Ejemplos:
- "Corregir errores HTML, CSS y JS del proyecto"
- "Completar documentación y bitácora de correcciones"
- "Validar formulario y mejorar responsividad"

### 6. Crear repositorio en GitHub (primera vez)

1. Inicia sesión en [GitHub.com](https://github.com)
2. Haz clic en el **+** arriba a la derecha → **New repository**
3. Nombre del repositorio: `actividad-10-caza-errores`
4. Descripción: `Proyecto Lúmina Rooftop Bar - Correcciones de errores intencionales`
5. Selecciona **Public** (si quieres compartir) o **Private** (si es solo para el docente)
6. **No** inicialices con README (ya tienes archivos locales)
7. Haz clic en **Create repository**

GitHub te mostrará instrucciones. Sigue con el paso 7.

### 7. Conectar repositorio local con GitHub

Copia la URL de tu repositorio (por ejemplo: `https://github.com/tu-usuario/actividad-10-caza-errores.git`)

En la terminal, ejecuta:

```bash
git remote add origin https://github.com/tu-usuario/actividad-10-caza-errores.git
```

Reemplaza `tu-usuario` con tu nombre de usuario en GitHub.

### 8. Cambiar rama a "main" (si es necesario)

```bash
git branch -M main
```

Esto asegura que tu rama se llama `main` (estándar moderno).

### 9. Subir cambios a GitHub

```bash
git push -u origin main
```

La primera vez usa `-u`. Las veces siguientes puedes solo hacer:

```bash
git push
```

Si se pide contraseña, usa tu **token de acceso personal** (no tu contraseña):
1. En GitHub: Settings → Developer settings → Personal access tokens → Generate new token
2. Dale permisos: `repo` (full control of private repositories)
3. Copia el token y úsalo como contraseña en Git

### 10. Verificar en GitHub

Abre tu repositorio en [github.com](https://github.com) y verifica que ves:
- ✓ Los archivos del proyecto
- ✓ El historial de commits
- ✓ Tu mensaje de commit

## Comandos posteriores (actualizaciones)

Después de hacer más cambios locales:

```bash
git status                    # Ver qué cambió
git add .                     # Agregar cambios
git commit -m "Mensaje"       # Registrar cambios
git push                      # Subir a GitHub
```

## Evitar errores comunes

### ✓ SÍ debes subir:
- `proyecto_con_errores/` (corregido)
- Archivos `.md` completados
- Tu bitácora y evidencias

### ✗ NO debes subir:
- Carpeta `.git` (se ignora automáticamente)
- Archivos temporales (`*.tmp`, `*.bak`)
- Carpetas `node_modules/` (si las hubieras creado)
- Archivos del sistema (`Thumbs.db`, `.DS_Store`)

### Usar .gitignore para evitar subir archivos innecesarios

El archivo `.gitignore` ya está configurado. Contiene:

```
.DS_Store
Thumbs.db
.vscode/
*.tmp
*.log
```

Si necesitas agregar más líneas, edita `.gitignore` y agrega un patrón por línea.

## Solución de problemas

### Problema: "fatal: Permission denied"
**Solución:** Crea un token personal en GitHub (ver paso 9) y úsalo como contraseña.

### Problema: "fatal: remote already exists"
**Solución:** Ya agregaste el remote. Si necesitas cambiar la URL:
```bash
git remote remove origin
git remote add origin https://github.com/nuevo-usuario/repo.git
```

### Problema: "fatal: branch 'main' does not exist"
**Solución:** Tu rama se llama `master`. Cámbiala a `main`:
```bash
git branch -M main
git push -u origin main
```

### Problema: "Your branch is ahead of origin"
**Solución:** Simplemente haz:
```bash
git push
```

### Problema: "Changes not staged for commit"
**Solución:** Agrega los cambios:
```bash
git add .
git commit -m "Mensaje"
git push
```

## Referencias útiles

- **Documentación oficial Git:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com
- **Comandos Git más usados:** https://git-scm.com/docs

## Recomendación para el docente

Si el docente solo quiere que subas la tarea a un repositorio (sin necesidad de commits frecuentes), puedes hacer un solo commit con todo:

```bash
git init
git add .
git commit -m "Actividad 10: Proyecto corregido y documentado"
git remote add origin [URL]
git branch -M main
git push -u origin main
```

Y listo. El docente puede descargar tu trabajo completo desde GitHub.

---

**¿Preguntas sobre Git?** Pregúntale al docente o revisa [git-scm.com](https://git-scm.com)
