# Cálculo Pitagórico

## Estado: active (S1–S2 + Núcleo / Protones / Neutrón / Espectros)

## Descripción

Cálculo basado en numerología pitagórica. Usa solo `fullName`; fecha, lugar, hora y RH se capturan en el perfil para destinos, ciclos y calendario (fuera de esta versión).

## Datos de entrada requeridos

| Campo | Requerido | Uso actual |
|-------|:---------:|------------|
| `fullName` | ✓ | S1, S2, Núcleo, Protones, Neutrón, Espectros |
| `birthDate` | — | Destinos / ciclos (fuera) |
| `birthTime` | — | Fuera |
| Ubicación + coords | — | Fuera |
| `bloodType` | — | Fuera |

## Tabla homóloga (Letras10)

Ciclo 1–9; formato Excel. Sin mapas Caldeo/Hebreo.

A1 B2 C3 D4 E5 F6 G7 H8 I9 J1 K2 L3 M4 N5 O6 P7 Q8 R9 S1 T2 U3 V4 W5 X6 Y7 Z8

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| J | K | L | M | N | O | P | Q | R |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| S | T | U | V | W | X | Y | Z |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |

Espacio no suma. `Ý` no está en `Letras10`; solo entra como vocal de Núcleo.

## Homólogos dígitos (0–9)

Identidad: `0→0`, `1→1`, … `9→9`. Implementación en `pitagorico.homolog.ts`.

## S1 — Homólogo letra-número

Grilla horizontal: cada palabra en fila; bajo cada letra/dígito, su homólogo numérico.

## S2 — Vibración atómica

Por palabra:

- **Letras por palabra:** conteo de caracteres (letras + dígitos)
- **Suma por palabra:** suma de homólogos de cada carácter

**Suma total:** suma de todas las sumas por palabra (sin reducir). Excel `AJ4!G14`.

## Núcleo / Protones / Neutrón

Excel: `AJ4!G12` / `G13` / `Coaching Cuántico!M25`.

### Vocales (columnas `AJ4!L14:Q14`)

| Vocal | Á/A | É/E | Í/I | Ó/O | Ú/U | Ý |
|-------|-----|-----|-----|-----|-----|---|
| Peso  | 1   | 5   | 9   | 6   | 3   | 7 |

`Y` no es vocal: la columna Q solo marca `Ý`. La captura sigue rechazando acentos; el motor cuenta ÁÉÍÓÚ/Ý si el nombre las trae.

**Núcleo** = Σ (conteo de cada vocal × peso). Equivale a sumar el homólogo de cada A E I O U (y 7 por cada Ý).

**Protones** = suma total − Núcleo.

**Reducción para personalidad** (`AJ4!A12` / `A13`), cuando Núcleo ≠ Protones:

- Si el valor tiene exactamente 2 dígitos y el segundo ≠ 0 → el segundo dígito.
- Si el valor tiene exactamente 2 dígitos y el segundo = 0 → el primer dígito.
- Si no tiene 2 dígitos → el valor entero.

**Neutrón:**

```
si Núcleo == Protones → Protones
  (rama Excel N24=1 está vacía en Coaching Cuántico)
si Protones == 0 → Núcleo
si Núcleo == 0 → Protones
si no → VALUE(CONCATENATE(A12, A13))
```

Para 56 / 54 → A12=6, A13=4 → Neutrón **64**.

## Espectros

Conteo de homólogos 1–9 en `AJ4!G15:G64` (`COUNTIF` =1 … =9). Cero se muestra como 0 (Excel deja la celda vacía).

## Algoritmo

```
words = split(fullName, " ")
for each word:
  cells = map each char to homolog via PITAGORICO_HOMOLOG_MAP
  letterCount = len(cells)
  letterSum = sum(cells.values)
totalSum = sum(letterSum for all words)

nucleo = sum of vowel weights over characters in fullName
protones = totalSum - nucleo
neutron = personalidad(nucleo, protones)
espectros[k] = count of homolog value k, k = 1..9
```

## Formato de salida

```typescript
interface PitagoricoResult {
  fullName: string;
  section1: { words: WordLetterBreakdown[] };
  section2: {
    words: WordVibrationRow[];
    totalSum: number;
    nucleo: number;
    protones: number;
    neutron: number;
  };
  espectros: number[]; // length 9, counts for 1..9
  completedSections: ("section1" | "section2" | "espectros")[];
}
```

## Casos de prueba de referencia

| Input | Letras/palabra | Sumas/palabra | Total | Núcleo | Protones | Neutrón | Espectros 1–9 |
|-------|----------------|---------------|-------|--------|----------|---------|---------------|
| `JULIO ERNESTO ARIAS BECERRA` | 5, 7, 5, 7 | 22, 33, 21, 34 | 110 | 56 | 54 | 64 | 6, 2, 3, 0, 5, 2, 0, 0, 6 |

Verificación manual:

- JULIO: 1+3+3+9+6 = 22. Vocales U I O = 3+9+6 = 18
- ERNESTO: 5+9+5+5+1+2+6 = 33. Vocales E E O = 5+5+6 = 16
- ARIAS: 1+9+9+1+1 = 21. Vocales A I A = 1+9+1 = 11
- BECERRA: 2+5+3+5+9+9+1 = 34. Vocales E E A = 5+5+1 = 11
- Núcleo 18+16+11+11 = 56. Protones 110−56 = 54. Neutrón concat(6,4) = 64

## UI

- Acordeón S1 / S2 / Espectros; S2 muestra la matriz y Núcleo / Protones / Neutrón
- Tema: ink type, white plates, gold 1px hairline (ver `docs/DESIGN.md`)
- Contenedor: `max-w-5xl`

## Notas para implementación

- Engine: `pitagorico.engine.ts`
- Homólogo: `pitagorico.homolog.ts` (sin Ý; Ý solo en vocales)
- Utils compartidos: `calculations/core/letterHomolog.utils.ts`
- Tests: `pitagorico.engine.test.ts`

## Fuera de esta versión

Destinos, ciclos, calendario. Reducción modular como Excel: conservar 10, 11 y 22; 12 → 3. No aplica a S1–S2 ni a Núcleo/Protones (sumas sin reducir). Caldeo / Hebreo no se inventan.
