# Cálculo Pitagórico

## Estado: active (S1–S2 + Núcleo / Protones / Neutrón / Espectros + destinos / ciclos + pináculos)

## Descripción

Cálculo basado en numerología pitagórica. `fullName` alimenta S1–S2 y personalidad. `birthDate` alimenta destinos, ciclos y pináculos (Excel `dias` / `meses` / `años` / `Destinos`; pináculos reconstruidos de `_mes*` OP, no el calendario diario). Lugar (mapa Leaflet), hora y RH se capturan y no entran a este motor. Sin mapas Caldeo/Hebreo.

## Datos de entrada requeridos

| Campo | Requerido | Uso actual |
|-------|:---------:|------------|
| `fullName` | ✓ | S1, S2, Núcleo, Protones, Neutrón, Espectros |
| `birthDate` | ✓ | Destinos / ciclos / pináculos |
| `birthTime` | — | Fuera |
| Ubicación + coords | — | Captura (mapa); fuera del motor |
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

dayR = reduceDay(birth day)      // tabla dias AX
monthR = reduceMonth(birth month) // tabla meses BC
yearR = yearFirstReduction(birth year) // años BG
destinoRaw = dayR + monthR + yearR
destino = destinosLookup(destinoRaw)   // BR display, BS kept

personalYearRaw = dayR + monthR + yearFirstReduction(calcYear)
personalYear = destinosLookup(personalYearRaw) with AN keep 11/22
universalYear = keepMaster(yearFirstReduction(calcYear))

dayP = pinnacleReduce(day)           // dias AY, no AX: 10 not kept
monthP = reduceMonth(month)          // meses BC
yearP = pinnacleReduce(yearFirstReduction(year)) // años BH / AJ53
P1 = pinnacleAdd(monthP, dayP)       // 1+1→11, 2+2→22; keep 11/22; 12→3; 10→1
P2 = pinnacleAdd(dayP, yearP)
P3 = pinnacleAdd(P1, P2)
P4 = pinnacleAdd(monthP, yearP)
firstEndAge = 36 - destinos.kept     // Destinos col 3
```

## Destinos y ciclos (Excel, no Formas)

Fuente: `AJ4` named ranges `dias`, `meses`, `años`, `Destinos`. Conflicto con la nota Formas (base 12 guarda 12): **Excel gana**. Conservar 10, 11, 22; **12 → 3**.

### Día (`VLOOKUP(day, dias, 2)` → AX)

Identidad 1–9. 10→1. **11→11**. **12→3**. 13–18 → 4–9. **19→10**. 20–21 → 2–3. **22→22**. 23–27 → 5–9. **28→10**. **29→11**. 30–31 → 3–4.

Regla: suma de dígitos; si el resultado es 10, 11 o 22 se detiene; 12 no se conserva.

### Mes (`VLOOKUP(month, meses, 2)` → BC)

1–9 identidad. 10→1. **11→11**. **12→3**.

### Año, primera reducción (`VLOOKUP(year, años, 2)` → BG)

Suma de dígitos del año. Si hay **11** o **22** contiguos, entran como compuesto (no 1+1 / 2+2).

| Año | BG |
|-----|----|
| 1965 | 21 |
| 2011 | 13 |
| 2022 | 24 |
| 1911 | 21 |
| 1922 | 32 |

Columnas BH/BI conservan 11 y 22; BJ las reduce. Destinos usa **BG** (primera reducción), no BJ.

### Destinos display (`VLOOKUP(raw, Destinos, 2)` → BR)

Compuestos: `10/1`, `11/2`, `22/4`. 12→3. 19→1 (el 10 compuesto solo aplica al valor 10). 29, 38, … → `11/2`.

Ejemplo: nacimiento **15 / 3 / 1965** → día 6 + mes 3 + año 21 → crudo **30** → BR **3**.

### Ciclos personal / universal

Año de cálculo = año calendario en curso (Excel `Coaching Cuántico!H53`).

- **Ciclo anual personal:** día reducido + mes reducido + BG del año de cálculo → Destinos. Intermedios AN: si el valor es 11 o 22, se conserva (`AJ4!AN37`–`AN39`).
- **Año universal:** BG del año de cálculo; 11 y 22 se conservan en el intermedio.

## Pináculos y etapas (Excel, mismo bloque)

Fuente UI: `Coaching Cuántico!D42:M50`. Valores OP: `AJ4!AB52` (1ª), `AD52` (2ª), `AC51` (3ª), `AC50` (4ª) = `VLOOKUP` en `_mes1`…`_mes9` / `_mes11` col 2–5. Esas tablas son también la DB del calendario; **no se copian**. La suma de abajo reproduce CE–CH salvo 12 P3 pendientes.

### Claves (Z53)

| Pieza | Celda | Tabla | vs destinos |
|-------|-------|-------|-------------|
| Mes | `X53` | `meses` col 2 | igual |
| Día | `AH53` | `dias` col 3 (AY) | destinos usa AX; AY **no guarda 10** |
| Año | `AJ53` | `años` col 3 (BH), o col 4 (BI) si BG ∈ {19, 28, 37} | destinos usa BG |

`pinnacleReduce`: conservar **11, 22**; **12 → 3**; **10 → 1**; resto suma de dígitos.

Día 15 → 6. Mes 3 → 3. Año 1965 BG=21 → BH=3.

### Suma (`pinnacleAdd`)

```
si a==1 y b==1 → 11
si a==2 y b==2 → 22
si no → pinnacleReduce(a+b)
```

P1 = mes+día, P2 = día+año, P3 = P1+P2, P4 = mes+año.

Display: `11/2`, `22/4` (nunca `10/1`).

**15 / 3 / 1965:** 3+6=9, 6+3=9, 9+9=18→9, 3+3=6 → **9, 9, 9, 6** (fila `_mes3` clave `030603`).

### Etapas (edades)

`G44 = 36 − VLOOKUP(H37, Destinos, 3)` (O37 vacío). Kept 10/11/22 no se colapsan.

| Etapa | Edades | Años (1965, destino 3) |
|-------|--------|------------------------|
| 1ª | 0 … `36−kept` | 1965–1998 |
| 2ª | +1 … +9 | 1999–2007 |
| 3ª | +1 … +9 | 2008–2016 |
| 4ª | +1 en adelante | 2017+ |

### Pendiente

- 12 P3 en `_mes*` vs `pinnacleAdd(P1,P2)`: `(2,2,5)` tabla 2 vs 11; `(2,7,4)` `(3,6,5)` `(4,5,6)` `(4,7,2)` `(5,4,7)` `(6,5,4)` `(6,5,22)` `(7,4,5)` `(11,7,4)` tabla 11 vs 2; `(2,9,11)` `(11,9,2)` tabla 22 vs 4.
- Desafíos (cols 6–9, \|unidad(a)−unidad(b)\| con 11→2, 22→4): 4 C3 conflictivos; no se implementan.
- Calendario mensual: fuera.

## Formato de salida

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
  destinos: {
    dayReduced: number;
    monthReduced: number;
    yearFirstReduction: number;
    raw: number;
    display: string;
    kept: number;
  };
  ciclos: {
    calculationYear: number;
    personalYear: { raw: number; display: string; kept: number };
    universalYear: { firstReduction: number; kept: number; display: string };
  };
  pinaculos: {
    keys: { day: number; month: number; year: number };
    items: {
      ordinal: 1 | 2 | 3 | 4;
      value: number;
      display: string;
      ageFrom: number;
      ageTo: number | null;
      yearFrom: number;
      yearTo: number | null;
    }[];
  };
  completedSections: ("section1" | "section2" | "espectros" | "destinos" | "pinaculos")[];
}
```

## Casos de prueba de referencia

| Input | Letras/palabra | Sumas/palabra | Total | Núcleo | Protones | Neutrón | Espectros 1–9 |
|-------|----------------|---------------|-------|--------|----------|---------|---------------|
| `JULIO ERNESTO ARIAS BECERRA` | 5, 7, 5, 7 | 22, 33, 21, 34 | 110 | 56 | 54 | 64 | 6, 2, 3, 0, 5, 2, 0, 0, 6 |

Destino (misma persona, fecha `1965-03-15`): 6 + 3 + 21 = 30 → display `3`.

Pináculos (misma fecha): claves 6 / 3 / 3 → **9, 9, 9, 6**. Etapas 0–33 / 34–42 / 43–51 / 52+.

Verificación manual:

- JULIO: 1+3+3+9+6 = 22. Vocales U I O = 3+9+6 = 18
- ERNESTO: 5+9+5+5+1+2+6 = 33. Vocales E E O = 5+5+6 = 16
- ARIAS: 1+9+9+1+1 = 21. Vocales A I A = 1+9+1 = 11
- BECERRA: 2+5+3+5+9+9+1 = 34. Vocales E E A = 5+5+1 = 11
- Núcleo 18+16+11+11 = 56. Protones 110−56 = 54. Neutrón concat(6,4) = 64

## UI

- Acordeón S1 / S2 / Espectros / Destinos y ciclos / Pináculos; S2 muestra la matriz y Núcleo / Protones / Neutrón
- Destinos: placas blancas, tipo ink, hairline gold 1px; compuestos `10/1` `11/2` `22/4`
- Pináculos: cuatro placas blancas, ink, hairline gold 1px; 1ª–4ª + edades/años; compuestos `11/2` `22/4` (nunca `10/1`)
- Tema: ink type, white plates, gold 1px hairline (ver `docs/DESIGN.md`)
- Contenedor: `max-w-5xl`

## Notas para implementación

- Engine: `pitagorico.engine.ts`
- Homólogo: `pitagorico.homolog.ts` (sin Ý; Ý solo en vocales)
- Utils compartidos: `calculations/core/letterHomolog.utils.ts`
- Tests: `pitagorico.engine.test.ts` (tablas día/mes/año + JULIO 110 / 56 / 54 / 64 + pináculos 15/3/1965)

## Fuera de esta versión

Calendario mensual. Desafíos (mismo bloque; no aprobados). 12 P3 de `_mes*` pendientes. Caldeo / Hebreo no se inventan. S1–S2 y Núcleo/Protones siguen sin reducir.
