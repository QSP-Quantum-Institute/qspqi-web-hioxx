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

Fecha, lugar, hora y RH se guardan en el perfil. Pitagórico S1–S2 usa solo el nombre.

## Tipos

| ID | Estado |
|----|--------|
| `pitagorico` | Activo S1–S2 |
| `estudio-cuantico` | Próximamente |
| `hebreo` | Próximamente |
| `caldeo` | Próximamente |

Cada tipo puede tener valores de letra distintos.

## Pitagórico S1–S2

Homólogo ciclo 1–9 (Excel `Letras10`). Dígitos = identidad. Espacio no suma.

S1: grilla letra/número por palabra. S2: letras por palabra, suma por palabra, suma total sin reducir.

Caso: `JULIO ERNESTO ARIAS BECERRA` → 5/7/5/7, 22/33/21/34, total 110.

## Acceso (iframe)

El portal firma un JWT HS256 de 5 minutos (`iss=qspqi-web-main`, `aud=qspqi-web-hioxx`, origen del padre). HIOXX lo verifica y exige `window.parent !== window`. El token llega por `postMessage` (o un hash `#hioxx_token=` que se borra al instante). El secreto HMAC se inyecta en build (`VITE_HIOXX_JWT_SECRET`); en un SPA estático queda en el bundle.

## Fuera de esta versión

Núcleo/protones/neutrón, destinos, ciclos, calendario, impresión, reducción 9/11/12 en UI, motores no pitagóricos, auth.

Reducción futura (Excel, no UI): conservar 10, 11, 22; 12 → 3.