# HIOXX — Producto

Calculadora del QSP Quantum Institute. No es aritmética genérica. Ejecuta módulos de cálculo con homólogos propios.

## Audiencia

- Ahora: visitante público que se calcula a sí mismo, solo dentro del iframe del portal (`/hioxx`).
- Visita directa al dominio de HIOXX: pantalla en blanco (sin captura ni resultados).
- Después: modo coach / lista (Excel MODO=2). No implementar en olas 0–2.

## Flujo

Captura (stepper) → Resumen → Tipo de cálculo → Resultados.

Pasos de captura (UX): nombre → fecha (día/mes/año) → lugar (país/departamento/ciudad + mapa + DMS) → hora militar → RH.

## Campos

| Campo | Regla |
|-------|--------|
| Nombre | Mayúsculas, `A-Z0-9` y espacios, ≥2 palabras, ≥5 caracteres. Sin acentos. |
| Fecha | Día, mes, año. Persistir `YYYY-MM-DD`. 1900–hoy. |
| Lugar | `country-state-city`. Mapa. Lat/lon + DMS obligatorios. Pin si Nominatim falla. |
| Hora | Militar `HH:mm`. |
| RH | A± B± AB± O± y OTRA (+ texto). |

Fecha, lugar, hora y RH se guardan en el perfil. Pitagórico S1–S2 + Núcleo / Protones / Neutrón / Espectros usa el nombre. Destinos y ciclos personales/universales usan la fecha de nacimiento. El mapa Leaflet es captura, no entra al motor.

## Tipos

| ID | Estado |
|----|--------|
| `pitagorico` | Activo S1–S2 + Núcleo / Protones / Neutrón / Espectros + destinos / ciclos |
| `estudio-cuantico` | Próximamente |
| `hebreo` | Próximamente |
| `caldeo` | Próximamente |

Cada tipo puede tener valores de letra distintos.

## Pitagórico S1–S2 + personalidad + espectros

Homólogo ciclo 1–9 (Excel `Letras10`). Dígitos = identidad. Espacio no suma. Mismo mapa de letras; no hay tablas Caldeo/Hebreo.

S1: grilla letra/número por palabra. S2: letras por palabra, suma por palabra, suma total sin reducir.

Personalidad (Excel `AJ4!G12/G13` + `Coaching Cuántico!M25`):

- **Núcleo** (Deseo Profundo): suma ponderada de vocales. Vocales: A E I O U Ý, más Á É Í Ó Ú en las columnas de vocales del Excel. Pesos pitagóricos 1, 5, 9, 6, 3, 7. `Y` no es vocal (la columna Excel marca `Ý`, no `Y`).
- **Protones** (Realización): suma total − Núcleo.
- **Neutrón** (Personalidad): si Núcleo = Protones → Protones (la rama `N24=1` del Excel está vacía). Si Protones = 0 → Núcleo. Si Núcleo = 0 → Protones. Si no, concatenar las unidades de personalidad de cada uno: en un valor de 2 dígitos, el segundo dígito, o el primero si el segundo es 0; si no tiene 2 dígitos, el valor entero.

Espectros: conteo de homólogos 1–9 (ceros visibles).

La captura sigue rechazando acentos; el motor cuenta ÁÉÍÓÚ/Ý si llegaran.

Caso nombre: `JULIO ERNESTO ARIAS BECERRA` → 5/7/5/7, 22/33/21/34, total 110, Núcleo 56, Protones 54, Neutrón 64, Espectros `[6,2,3,0,5,2,0,0,6]`.

## Destinos y ciclos (Excel AJ4, no Formas de Calculo)

Tablas `dias` / `meses`: conservar **10, 11 y 22** como resultado (p. ej. 19→10, 11→11, 22→22); **12 → 3**. El 10 de entrada reduce a 1.

Año, primera reducción (`años` BG): suma de dígitos; si el año contiene 11 o 22 contiguos, se conservan en esa suma. `2011→13`, `2022→24`, `1911→21`, `1922→32`.

**Destino** (sendero de vida): día reducido + mes reducido + primera reducción del año de nacimiento. Ejemplo `15 / 3 / 1965` → 6 + 3 + 21 = **30** → tabla Destinos **3**. La UI muestra compuestos `10/1`, `11/2`, `22/4` (nunca 12).

Ciclos personal y universal del año de cálculo (año calendario en curso): misma suma día+mes+año (personal) o primera reducción del año (universal). Intermedios AN conservan 11 y 22.

No hay mapas Caldeo/Hebreo. Pináculos y calendario mensual quedan fuera.

## Acceso (iframe)

El portal firma un JWT HS256 de 5 minutos (`iss=qspqi-web-main`, `aud=qspqi-web-hioxx`, origen del padre). HIOXX lo verifica y exige `window.parent !== window`. El token llega por `postMessage` (o un hash `#hioxx_token=` que se borra al instante). El secreto HMAC se inyecta en build (`VITE_HIOXX_JWT_SECRET`); en un SPA estático queda en el bundle.

## Fuera de esta versión

Pináculos, calendario mensual, impresión, motores no pitagóricos (Caldeo/Hebreo/Estudio Cuántico), auth. No inventar homólogos Caldeo/Hebreo.