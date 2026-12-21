
# GYMFLOW – GUÍA DE ESTILO

> Versión visual (sustituye la página «Guia d'estil» de Figma): [`guia-estil.html`](guia-estil.html).
> Valores exactos: [`tokens.json`](tokens.json) · variables CSS: [`tokens.css`](tokens.css) · componentes: [`components.css`](components.css).

## 1. Identidad visual y mood board

**Nombre:** GymFlow

**Concepto:** Aplicación de gestión de gimnasios que permite administrar socios, consultar actividades y reservar clases.

**Personalidad de marca:**
- Moderna
- Deportiva
- Dinámica
- Cercana
- Sencilla y accesible

**Estilo visual:**

La interfaz utiliza un diseño limpio y ordenado, con predominio del verde, fondos claros y elementos visuales sencillos. Se busca transmitir energía, salud y confianza.

## 2. Logotipo

El logotipo estará formado por:
- Nombre: GYMFLOW.
- Símbolo: una figura sencilla que represente movimiento y actividad física.
- Tipografía: sans serif, moderna y en negrita.

**Variaciones:**
- Versión completa: símbolo + nombre GYMFLOW.
- Versión compacta: únicamente el símbolo.
- Versión para fondo claro: símbolo en verde (primary) y texto en verde oscuro.
- Versión para fondo oscuro: símbolo y texto en blanco.

**Normas de uso:**
- No deformar el logotipo.
- No cambiar sus colores originales.
- No girarlo.
- Mantener un espacio libre alrededor.

## 3. Paleta de colores (por rol)

Se utiliza el verde como color principal porque transmite salud, energía y bienestar.
Los colores se nombran por su **rol** (Material Design), no por su nombre: si un día cambiamos el verde o añadimos un modo oscuro, no hay que tocar cada pantalla.
Los valores exactos están en `docs/disseny/tokens.json` y se comprueban con `npm test`.

| Rol | Código | Uso | Contraste |
|---|---|---|---|
| primary / onPrimary | #0B6E4F / #FFFFFF | Botón principal («Reservar»), elemento activo | 6,3:1 |
| primaryHover | #064E3B | Botón principal con el ratón encima (antes «verde oscuro») | — |
| secondary / onSecondary | #D9F0E5 / #064E3B | Chips de filtro seleccionados, fondos destacados | 8,1:1 |
| surface / onSurface | #F3F4F6 / #1C1B1F | Fondo general y texto normal | 15,6:1 |
| surfaceContainer | #FFFFFF | Fondo de tarjetas y diálogos | — |
| onSurfaceVariant | #4B5563 | Texto secundario | 6,9:1 sobre el fondo |
| outline | #6B7280 | Bordes de campos y separadores | 4,4:1 (mín. 3:1) |
| disabled / onDisabled | #E5E7EB / #4B5563 | Controles desactivados | 6,1:1 |
| error / onError | #B42318 / #FFFFFF | Errores (siempre con icono y texto) | 6,6:1 |
| success / onSuccess | #15803D / #FFFFFF | Confirmaciones («Reserva feta») | 5,0:1 |
| warning / onWarning | #B45309 / #FFFFFF | Avisos (clase «Plena») | 5,0:1 |
| info / onInfo | #2563EB / #FFFFFF | Información | 5,2:1 |

> Cambio respecto a la primera versión: el texto secundario pasa de #6B7280 a #4B5563, porque #6B7280 sobre el fondo gris (#F3F4F6) da 4,4:1 y no llega al 4,5:1 que pide la WCAG para texto. #6B7280 se queda como color de bordes (outline), donde basta 3:1.

## 4. Tipografía

**Familia principal:** Inter.

Se utiliza una tipografía sans serif para facilitar la lectura en pantallas.

| Elemento | Tamaño | Peso |
|---|---:|---|
| H1 | 36 px | Bold |
| H2 | 28 px | Bold |
| H3 | 22 px | Semibold |
| Texto normal | 16 px | Regular |
| Texto secundario | 14 px | Regular |
| Botones | 16 px | Semibold |
| Etiquetas | 14 px | Medium |

**Normas:**
- Utilizar alineación izquierda en textos.
- Mantener una buena separación entre líneas.
- No utilizar más de dos familias tipográficas.
- No utilizar tamaños inferiores a 12 px.

## 5. Estructura y espaciado

La interfaz se organiza mediante una estructura clara y consistente.

**Diseño de escritorio:**
- Ancho de referencia: 1440 px.
- Cuadrícula de 12 columnas.
- Margen exterior de 24 px.

**Diseño móvil:**
- Ancho de referencia: 360 px.
- Cuadrícula de 4 columnas.
- Margen exterior de 16 px.

**Escala de espaciado basada en 8 px:**

| Token | Valor |
|---|---:|
| XS | 4 px |
| S | 8 px |
| M | 16 px |
| L | 24 px |
| XL | 32 px |
| XXL | 48 px |

## 6. Iconos e imágenes

**Estilo de iconos:**
- Sencillos y reconocibles.
- Preferiblemente lineales.
- Mantener el mismo estilo en toda la aplicación.

**Biblioteca recomendada:** Material Symbols.

**Tamaños:**
- Iconos pequeños: 16 px.
- Iconos normales: 24 px.
- Iconos destacados: 32 px.

**Imágenes:**
- Fotografías relacionadas con el deporte y el gimnasio.
- Imágenes de buena calidad.
- Evitar imágenes que dificulten la lectura.

## 7. Elementos de interfaz

### Botones

| Tipo | Uso |
|---|---|
| Filled | Acciones principales, como reservar |
| Outlined | Acciones secundarias |
| Text | Acciones menos importantes |

**Estados de los botones:**
- Normal: aspecto habitual.
- Hover: cambia ligeramente el fondo.
- Focus: muestra un contorno visible.
- Pressed: indica que se ha pulsado.
- Disabled: aparece atenuado y no permite interacción.

### Campos de texto

- Fondo blanco.
- Borde gris.
- Texto de ayuda cuando sea necesario.
- Etiquetas visibles.
- Estado de error con borde rojo y mensaje explicativo.
- Focus con contorno verde visible.

### Tarjetas

Se utilizan para mostrar:
- Información de socios.
- Clases disponibles.
- Próximas reservas.
- Estadísticas del gimnasio.

### Menús

- Menú lateral para recepción.
- Navegación inferior para la aplicación móvil del socio.
- Elemento activo destacado en verde.

### Diálogos y mensajes

Se utilizan para confirmar acciones y comunicar resultados.

Un buen mensaje dice **qué ha pasado** y **qué puede hacer el usuario**, con sus palabras y en una sola idea. Los errores llevan icono y texto, no solo color rojo.

| ✗ Mal | ✓ Bien |
|---|---|
| Error 409 | Aquesta classe és plena. Vols apuntar-te a la llista d'espera? |
| Operació realitzada correctament | Reserva feta: Spinning, dimarts a les 19:00. |
| Segur? | Vols anul·lar la reserva de Spinning de dimarts? |

## 8. Accesibilidad visual

GymFlow seguirá los criterios WCAG 2.2 AA.

- Contraste mínimo de 4,5:1 para texto normal.
- Contraste mínimo de 3:1 para texto grande.
- Los iconos y controles deben tener contraste suficiente.
- No utilizar únicamente el color para comunicar errores.
- Mostrar siempre el foco del teclado.
- Los controles tendrán un tamaño adecuado para facilitar su uso.

## 9. Consistencia del diseño

Todos los apartados de GymFlow deberán mantener:
- La misma paleta de colores.
- La misma tipografía.
- Los mismos tamaños de botones.
- La misma escala de espaciado.
- Un estilo de iconos coherente.
- Una estructura visual sencilla y reconocible.
