# VOLEY LAB PRO (v31.4)

## Novedades v31.4
- **Optimización real del orden intra-sesión:** `mappedExercises.sort()` prioriza primero los pares *Complex Training* (`papPairGroup` / `papPairStep`) antes de ordenar por categorías, evitando que el salto A2 se separe del estímulo principal A1.
- **Motor `optimizeSessionExerciseOrder()` y `getExerciseOptimizationRank()`:** ordena movilidad/activación -> microdosis hombro/escápula -> pares Complex (A1/A2) con ICRI (descanso pasivo o movilidad no fatigante) -> aterrizajes controlados -> unilateralidad por asimetría -> core/antirotación -> isometría tendinosa -> vuelta a la calma.
- **Todo lo de v31.3 y previos conservado:** sin autocompletar, PAPE 3-7 min, VBT (VL <= 10%), dolor 24 h, REDs 2023, carga de partidos + sRPE + tapering y `SCHEMA_VERSION = 29` / `IDB_NAME = 'VoleyLabProDB_v28'`.
