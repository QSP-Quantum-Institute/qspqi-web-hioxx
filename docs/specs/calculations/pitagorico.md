# Cálculo Pitagórico

## Estado: active (S1–S2)

## Descripción

Cálculo basado en numerología pitagórica. En olas 0–2 solo usa `fullName`; fecha, lugar, hora y RH se capturan en el perfil para motores futuros.

## Datos de entrada requeridos

| Campo | Requerido | Uso actual |
|-------|:---------:|------------|
| `fullName` | ✓ | S1 y S2 |
| `birthDate` | — | Olas futuras |
| `birthTime` | — | Olas futuras |
| Ubicación + coords | — | Olas futuras |
| `bloodType` | — | Olas futuras |

## Tabla homóloga (Letras10)

Ciclo 1–9; formato Excel:

A1 B2 C3 D4 E5 F6 G7 H8 I9 J1 K2 L3 M4 N5 O6 P7 Q8 R9 S1 T2 U3 V4 W5 X6 Y7 Z8

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| J | K | L | M | N | O | P | Q | R |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| S | T | U | V | W | X | Y | Z |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |

Espacio no suma.

## Homólogos dígitos (0–9)

Identidad: `0→0`, `1→1`, … `9→9`. Implementación en `pitagorico.homolog.ts`.

## S1 — Homólogo letra-número

Grilla horizontal: cada palabra en fila; bajo cada letra/dígito, su homólogo numérico.

## S2 — Vibración atómica

Por palabra:

- **Letras por palabra:** conteo de caracteres (letras + dígitos)
- **Suma por palabra:** suma de homólogos de cada carácter

**Suma total:** suma de todas las sumas por palabra (sin reducir).

## Algoritmo

```
words = split(fullName, " ")
for each word:
  cells = map each char to homolog via PITAGORICO_HOMOLOG_MAP
  letterCount = len(cells)
  letterSum = sum(cells.values)
totalSum = sum(letterSum for all words)
```

## Formato de salida

```typescript
interface PitagoricoResult {
  fullName: string;
  section1: { words: WordLetterBreakdown[] };
  section2: { words: WordVibrationRow[]; totalSum: number };
  completedSections: ("section1" | "section2")[];
}
```

## Casos de prueba de referencia

| Input | Letras/palabra | Sumas/palabra | Total |
|-------|----------------|---------------|-------|
| `JULIO ERNESTO ARIAS BECERRA` | 5, 7, 5, 7 | 22, 33, 21, 34 | 110 |

Verificación manual:

- JULIO: 1+3+3+9+6 = 22
- ERNESTO: 5+9+5+5+1+2+6 = 33
- ARIAS: 1+9+9+1+1 = 21
- BECERRA: 2+5+3+5+9+9+1 = 34

## UI

- Acordeón S1 / S2
- Tema: ink type, white plates, gold 1px hairline (ver `docs/DESIGN.md`)
- Contenedor: `max-w-5xl`

## Notas para implementación

- Engine: `pitagorico.engine.ts`
- Homólogo: `pitagorico.homolog.ts`
- Utils compartidos: `calculations/core/letterHomolog.utils.ts`
- Tests: `pitagorico.engine.test.ts`

## Olas futuras (no S1–S2)

Núcleo, protones, neutrón, destinos, ciclos y calendario del Excel. Reducción modular como Excel: conservar 10, 11 y 22; 12 → 3. No aplica a S1–S2 (sumas sin reducir en UI).