const GOAL_INTENSITY_OPTIONS = {
salto: {
title: 'Salto Vertical (Bloqueo y Batida)',
shortName: 'Salto Vertical',
metricKey: 'salto_cmj',
options: {
moderada: {
id: 'moderada',
label: 'Moderada',
rpe: 'RPE 7',
pretemporada: { gain12w: '+4 a +5 cm', gainCycle: '+1.5 a +2 cm / ciclo 4s', cmjDelta: 4.5, desc: 'Control excéntrico, técnica de batida y elasticidad sin impacto excesivo.' },
temporada:    { gain12w: '+3 a +4 cm', gainCycle: '+1 a +1.5 cm / ciclo 3-4s', cmjDelta: 3.5, desc: 'Mantiene piernas frescas para el partido mientras gana eficiencia en batida.' }
},
competitiva: {
id: 'competitiva',
label: 'Competitiva',
rpe: 'RPE 8',
pretemporada: { gain12w: '+6 a +8 cm', gainCycle: '+2.5 a +3 cm / ciclo 4s', cmjDelta: 7.0, desc: 'Pliometría reactiva (<200ms) + fuerza explosiva unilateral de alto retorno.' },
temporada:    { gain12w: '+5 a +6 cm', gainCycle: '+1.5 a +2 cm / ciclo 3-4s', cmjDelta: 5.5, desc: 'Dosis óptima de potencia vertical en 2 sesiones/sem sin sobrecarga rotuliana.' }
},
maxima: {
id: 'maxima',
label: 'Máxima / Élite',
rpe: 'RPE 9',
pretemporada: { gain12w: '+9 a +11 cm', gainCycle: '+3.5 a +4 cm / ciclo 4s', cmjDelta: 10.0, desc: 'Complejos de contraste PAP, saltos de choque y máxima intensidad neural.' },
temporada:    { gain12w: '+7 a +8 cm', gainCycle: '+2 a +2.5 cm / ciclo 3-4s', cmjDelta: 7.5, desc: 'Alta exigencia PAP; requiere controlar descanso 48–72h antes de cada partido.' }
}
}
},
fuerza_piernas: {
title: 'Fuerza en las Piernas',
shortName: 'Fuerza Piernas',
metricKey: 'rm_sentadilla',
options: {
moderada: {
id: 'moderada',
label: 'Moderada',
rpe: 'RPE 7',
pretemporada: { gain12w: '+12% a +16% fuerza', gainCycle: '+4% a +6% / ciclo 4s', pctDelta: 0.14, desc: 'Fuerza unilateral controlada y estabilidad articular sin agujetas limitantes.' },
temporada:    { gain12w: '+10% a +14% fuerza', gainCycle: '+3% a +4% / ciclo 3-4s', pctDelta: 0.12, desc: 'Sostiene la base estructural y protege rodillas durante toda la liga.' }
},
competitiva: {
id: 'competitiva',
label: 'Competitiva',
rpe: 'RPE 8',
pretemporada: { gain12w: '+18% a +25% fuerza', gainCycle: '+6% a +8% / ciclo 4s', pctDelta: 0.22, desc: 'Sobrecarga progresiva en búlgaras, cadena posterior y frenado excéntrico.' },
temporada:    { gain12w: '+15% a +20% fuerza', gainCycle: '+5% a +6% / ciclo 3-4s', pctDelta: 0.17, desc: 'Estímulo intenso concentrado en Martes para llegar recuperado al fin de semana.' }
},
maxima: {
id: 'maxima',
label: 'Máxima / Élite',
rpe: 'RPE 9',
pretemporada: { gain12w: '+26% a +35% fuerza', gainCycle: '+9% a +12% / ciclo 4s', pctDelta: 0.30, desc: 'Máxima tensión mecánica, isometrías pesadas y contraste PAP de tren inferior.' },
temporada:    { gain12w: '+20% a +25% fuerza', gainCycle: '+6% a +8% / ciclo 3-4s', pctDelta: 0.22, desc: 'Volumen alto de fuerza; vigilar fatiga neuromuscular si hay doble jornada.' }
}
}
},
reaccion_agilidad: {
title: 'Tiempo de Reacción y Agilidad',
shortName: 'Reacción & Agilidad',
metricKey: 'test_t',
options: {
moderada: {
id: 'moderada',
label: 'Moderada',
rpe: 'RPE 7',
pretemporada: { gain12w: '-0.20 a -0.30 s (Test T)', gainCycle: '-0.08 s / ciclo 4s', timeDrop: 0.25, desc: 'Mejora postura baja de defensa, split-step y frenos laterales limpios.' },
temporada:    { gain12w: '-0.15 a -0.25 s (Test T)', gainCycle: '-0.06 s / ciclo 3-4s', timeDrop: 0.20, desc: 'Mantiene chispa defensiva y lectura visual sin desgaste metabólico extra.' }
},
competitiva: {
id: 'competitiva',
label: 'Competitiva',
rpe: 'RPE 8',
pretemporada: { gain12w: '-0.35 a -0.50 s (Test T)', gainCycle: '-0.14 s / ciclo 4s', timeDrop: 0.42, desc: 'Cambios de dirección explosivos en 2 tiempos y estímulos reactivos rápidos.' },
temporada:    { gain12w: '-0.30 a -0.45 s (Test T)', gainCycle: '-0.11 s / ciclo 3-4s', timeDrop: 0.36, desc: 'Transferencia directa a defensa rasante y desplazamientos de bloqueo.' }
},
maxima: {
id: 'maxima',
label: 'Máxima / Élite',
rpe: 'RPE 9',
pretemporada: { gain12w: '-0.55 a -0.75 s (Test T)', gainCycle: '-0.20 s / ciclo 4s', timeDrop: 0.65, desc: 'Circuitos de reacción dual a velocidad máxima de partido y recuperación inmediata.' },
temporada:    { gain12w: '-0.45 a -0.60 s (Test T)', gainCycle: '-0.15 s / ciclo 3-4s', timeDrop: 0.52, desc: 'Máxima velocidad de pies y reflejos; pausas completas para calidad neural.' }
}
}
},
remate_brazo: {
title: 'Potencia de Remate y Brazo',
shortName: 'Potencia Remate',
metricKey: 'flexiones_palmada',
options: {
moderada: {
id: 'moderada',
label: 'Moderada',
rpe: 'RPE 7',
pretemporada: { gain12w: '+6% a +9% vel. brazo', gainCycle: '+2% a +3% / ciclo 4s', pctDelta: 0.08, desc: 'Fortalece manguito rotador, escápula y cadena core-hombro sin sobrecarga.' },
temporada:    { gain12w: '+5% a +8% vel. brazo', gainCycle: '+2% / ciclo 3-4s', pctDelta: 0.065, desc: 'Protege el hombro ante alto volumen de remates y saques en competición.' }
},
competitiva: {
id: 'competitiva',
label: 'Competitiva',
rpe: 'RPE 8',
pretemporada: { gain12w: '+10% a +14% vel. brazo', gainCycle: '+3.5% a +5% / ciclo 4s', pctDelta: 0.12, desc: 'Empuje balístico, rotación torácica explosiva y látigo rápido de ataque.' },
temporada:    { gain12w: '+9% a +13% vel. brazo', gainCycle: '+3% a +4% / ciclo 3-4s', pctDelta: 0.11, desc: 'Potencia de golpeo sostenida combinada con blindaje escapular Y-T-W.' }
},
maxima: {
id: 'maxima',
label: 'Máxima / Élite',
rpe: 'RPE 9',
pretemporada: { gain12w: '+15% a +20% vel. brazo', gainCycle: '+5% a +7% / ciclo 4s', pctDelta: 0.175, desc: 'Complejos PAP superiores (isometría + palmada + látigo máximo) y core aéreo.' },
temporada:    { gain12w: '+13% a +16% vel. brazo', gainCycle: '+4% a +5% / ciclo 3-4s', pctDelta: 0.145, desc: 'Máxima aceleración de brazo; evitar el día previo a partidos de alta exigencia.' }
}
}
},
aceleracion_piernas: {
title: 'Aceleración Primer Paso (0–5m)',
shortName: 'Aceleración 0-5m',
metricKey: 'sprint_5m',
options: {
moderada: {
id: 'moderada',
label: 'Moderada',
rpe: 'RPE 7',
pretemporada: { gain12w: '-0.04 a -0.06 s en 5m', gainCycle: '-0.02 s / ciclo 4s', sprintDrop: 0.05, desc: 'Mejora ángulo de salida desde split-step y frecuencia inicial de apoyos.' },
temporada:    { gain12w: '-0.04 a -0.05 s en 5m', gainCycle: '-0.015 s / ciclo 3-4s', sprintDrop: 0.045, desc: 'Mantiene reactividad en los primeros 3 pasos de aproximación y defensa.' }
},
competitiva: {
id: 'competitiva',
label: 'Competitiva',
rpe: 'RPE 8',
pretemporada: { gain12w: '-0.07 a -0.10 s en 5m', gainCycle: '-0.03 s / ciclo 4s', sprintDrop: 0.085, desc: 'Proyección horizontal explosiva, triple extensión y frenos secos en cuña.' },
temporada:    { gain12w: '-0.06 a -0.09 s en 5m', gainCycle: '-0.025 s / ciclo 3-4s', sprintDrop: 0.075, desc: 'Aceleración explosiva en espacios cortos de cancha sin acumulación de lactato.' }
},
maxima: {
id: 'maxima',
label: 'Máxima / Élite',
rpe: 'RPE 9',
pretemporada: { gain12w: '-0.11 a -0.15 s en 5m', gainCycle: '-0.045 s / ciclo 4s', sprintDrop: 0.13, desc: 'Salidas máximas con estímulo visual + bounds horizontales y PAP de cadera.' },
temporada:    { gain12w: '-0.09 a -0.12 s en 5m', gainCycle: '-0.035 s / ciclo 3-4s', sprintDrop: 0.105, desc: 'Arranque eléctrico competitivo con descansos completos de 60s entre series.' }
}
}
},
hipertrofia_tendon: {
title: 'Hipertrofia Funcional & Tendón (Base + Posición)',
shortName: 'Hipertrofia & Tendón',
metricKey: 'rm_sentadilla',
options: {
moderada: {
id: 'moderada',
label: 'Moderada',
rpe: 'RPE 7 (RIR 3)',
pretemporada: { gain12w: '+1.0 a +1.5 kg masa magra', gainCycle: '+0.4 kg / ciclo 4s', pctDelta: 0.12, desc: 'Base estructural general (65%) + ajuste por posición (35%) sin fatiga residual.' },
temporada:    { gain12w: 'Mantenimiento magro + colágeno', gainCycle: 'Rigidez tendinosa estable', pctDelta: 0.08, desc: 'Preserva masa muscular y protege tendón rotuliano/Aquiles durante partidos.' }
},
competitiva: {
id: 'competitiva',
label: 'Competitiva',
rpe: 'RPE 8 (RIR 2)',
pretemporada: { gain12w: '+1.8 a +2.5 kg masa magra', gainCycle: '+0.7 kg / ciclo 4s', pctDelta: 0.18, desc: 'Protocolo Heavy Slow Resistance (3s-3s, RIR 2) para hipertrofia miofibrilar y tendón.' },
temporada:    { gain12w: '+0.8 a +1.2 kg masa magra', gainCycle: '+0.3 kg / ciclo 3-4s', pctDelta: 0.12, desc: 'Microdosis HSR en día lejano al partido para ganar fuerza sin perder frescura.' }
},
maxima: {
id: 'maxima',
label: 'Máxima / Élite',
rpe: 'RPE 8.5 (RIR 1-2)',
pretemporada: { gain12w: '+2.5 a +3.5 kg masa magra', gainCycle: '+1.0 kg / ciclo 4s', pctDelta: 0.24, desc: 'Máxima síntesis miofibrilar y rigidez tendinosa (Bohm 2015 / Kongsgaard HSR).' },
temporada:    { gain12w: '+1.0 a +1.5 kg masa magra', gainCycle: '+0.4 kg / ciclo 3-4s', pctDelta: 0.15, desc: 'Alta carga mecánica controlada con descarga pliométrica pre-partido.' }
}
}
}
};
const METRIC_VARIANTS = {
alcance_bloqueo: [
{ id: 'bloq_pared_red', label: 'Alcance salto estático bloqueo (Pared / Red / Aro)', unit: 'm', step: '0.01', dir: 'higher', type: 'block_reach', placeholder: '2.98', badgeNote: 'Estándar Vóley', tip: 'Salta desde parado con 2 manos arriba y marca el punto más alto alcanzado.' },
{ id: 'bloq_1mano_pared', label: 'Alcance salto estático a 1 mano (Pared / Tablero)', unit: 'm', step: '0.01', dir: 'higher', type: 'block_reach', placeholder: '3.02', badgeNote: '1 Mano', tip: 'Ideal si mides con tiza o marca en pared usando una sola mano.' },
{ id: 'bloq_sj_pausa', label: 'Alcance salto desde media sentadilla con pausa 2s (SJ)', unit: 'm', step: '0.01', dir: 'higher', type: 'block_reach', placeholder: '2.92', badgeNote: 'Fuerza Pura', tip: 'Flexiona rodillas 2 segundos antes de saltar para medir potencia concéntrica pura.' },
{ id: 'bloq_rebote_corto', label: 'Alcance segundo salto tras caída suave (Reactivo)', unit: 'm', step: '0.01', dir: 'higher', type: 'block_reach', placeholder: '2.95', badgeNote: 'Bloqueo Doble', tip: 'Simula aterrizar de un bloqueo y volver a saltar rápido.' }
],
salto_cmj: [
{ id: 'cmj_directo', label: 'Salto vertical estático neto (CMJ — En cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'cmj_pro', placeholder: '58', badgeNote: 'Dato Directo / Auto', tip: 'Se calcula solo al ingresar tus alcances, o escribe aquí tus cm de salto si ya los sabes.' },
{ id: 'sj_sin_impulso', label: 'Salto desde sentadilla sin contramovimiento (Squat Jump)', unit: 'cm', step: '0.5', dir: 'higher', type: 'cmj_pro', placeholder: '53', badgeNote: 'Sin Rebote', tip: 'Baja a 90°, mantén 2 segundos quieto y salta lo más alto posible.' },
{ id: 'cmj_manos_cintura', label: 'Salto vertical con manos en la cintura (CMJ estricto)', unit: 'cm', step: '0.5', dir: 'higher', type: 'cmj_pro', placeholder: '50', badgeNote: 'Sin Brazos', tip: 'Aísla la potencia pura de piernas sin ayuda del braceo.' },
{ id: 'salto_unipodal_cm', label: 'Salto vertical a 1 pierna (Pierna de batida — cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'cmj_pro', placeholder: '38', badgeNote: 'Unilateral', tip: 'Mide la diferencia entre tu alcance parado y tu salto a 1 pierna.' }
],
alcance_remate: [
{ id: 'remate_3pasos', label: 'Alcance salto con batida completa 3 pasos (Pared / Red)', unit: 'm', step: '0.01', dir: 'higher', type: 'spike_reach', placeholder: '3.12', badgeNote: 'Batida Completa', tip: 'Aproximación completa de remate tocando el punto más alto.' },
{ id: 'remate_2pasos', label: 'Alcance salto con batida corta 2 pasos (Espacio reducido)', unit: 'm', step: '0.01', dir: 'higher', type: 'spike_reach', placeholder: '3.08', badgeNote: 'Espacio Corto', tip: 'Solo los últimos 2 pasos (Largo-Corto) si tienes poco espacio.' },
{ id: 'remate_1paso', label: 'Alcance salto con 1 paso de impulso (En casa / patio)', unit: 'm', step: '0.01', dir: 'higher', type: 'spike_reach', placeholder: '3.04', badgeNote: '1 Paso', tip: 'Un paso rápido + freno en cuña y salto vertical.' },
{ id: 'remate_zaguero', label: 'Alcance salto con impulso diagonal / zaguero', unit: 'm', step: '0.01', dir: 'higher', type: 'spike_reach', placeholder: '3.10', badgeNote: 'Ataque Zaguero', tip: 'Batida proyectada hacia adelante como ataque desde línea de 3m.' }
],
salto_carrera: [
{ id: 'batida_directo', label: 'Salto vertical con batida neto (En cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'spike_jump_pro', placeholder: '68', badgeNote: 'Dato Directo / Auto', tip: 'Se calcula solo con tus alcances o puedes escribir directamente tus cm de salto en carrera.' },
{ id: 'batida_corta_cm', label: 'Salto vertical con 2 pasos cortos (En cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'spike_jump_pro', placeholder: '64', badgeNote: 'Espacio Corto', tip: 'Diferencia entre alcance parado a 1 mano y salto con 2 pasos.' },
{ id: 'salto_lateral_cm', label: 'Salto vertical tras desplazamiento lateral de 2m (En cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'spike_jump_pro', placeholder: '60', badgeNote: 'Transición Red', tip: 'Desplázate 2 metros lateralmente, frena y salta vertical.' }
],
broad_jump: [
{ id: 'broad_jump_std', label: 'Salto horizontal a pies juntos (Broad Jump)', unit: 'cm', step: '1', dir: 'higher', type: 'jump_horiz', thresh: [220, 245, 268], placeholder: '240', badgeNote: 'Estándar Cancha', tip: 'Desde parado con pies juntos, salta lo más lejos posible hacia adelante.' },
{ id: 'broad_jump_step', label: 'Salto largo desde 1 paso / zancada explosiva', unit: 'cm', step: '1', dir: 'higher', type: 'jump_horiz', thresh: [235, 260, 285], placeholder: '255', badgeNote: 'Con 1 paso', tip: 'Da 1 paso de impulso y salta horizontalmente cayendo con ambos pies.' },
{ id: 'salto_1pierna_horiz', label: 'Salto horizontal a 1 pierna (Distancia máxima)', unit: 'cm', step: '1', dir: 'higher', type: 'jump_horiz', thresh: [175, 200, 225], placeholder: '195', badgeNote: 'Unilateral', tip: 'Salta hacia adelante con tu pierna dominante y aterriza estable.' },
{ id: 'squat_jumps_15s', label: 'Saltos desde sentadilla consecutivos en 15s (Capacidad Anaeróbica Local)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [11, 15, 19], placeholder: '14', badgeNote: 'Sin Espacio', tip: 'Ideal si estás en una habitación pequeña sin espacio para saltar hacia adelante.' },
{ id: 'step_up_potencia_20s', label: 'Subidas rápidas a escalón/silla en 20s (Resistencia Fuerza Local)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [14, 20, 26], placeholder: '18', badgeNote: 'Bajo Impacto', tip: 'Opción sin impacto si hoy tienes molestia en rodillas o tobillos.' }
],
sprint_5m: [
{ id: 'sprint_5m_std', label: 'Aceleración 5m primer paso (Cronómetro)', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [1.16, 1.08, 1.00], placeholder: '1.08', badgeNote: 'Cancha / Patio', tip: 'Desde posición baja de defensa, corre 5 metros a máxima velocidad.' },
{ id: 'salida_3m_toque', label: 'Salida rápida 3m ida y vuelta con toque suelo', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [1.85, 1.70, 1.55], placeholder: '1.72', badgeNote: 'Espacio 3m', tip: 'Corre 3m, toca la línea/suelo y vuelve al punto de inicio.' },
{ id: 'split_step_2m', label: 'Reacción Split-Step + desplazamiento lateral 2m ida y vuelta', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [1.75, 1.55, 1.38], placeholder: '1.58', badgeNote: 'Espacio 2m', tip: 'Salto corto de activación + deslizamiento lateral rápido 2m y regreso.' },
{ id: 'skipping_10s', label: 'Skipping máxima velocidad en el sitio 10s (Total pasos)', unit: 'pasos', step: '1', dir: 'higher', type: 'agility_reps', thresh: [34, 42, 50], placeholder: '40', badgeNote: 'En Casa (0m)', tip: 'Eleva rodillas rápido en el sitio durante 10 segundos sin desplazarte.' },
{ id: 'fast_feet_10s', label: 'Pies rápidos (Fast Feet) en postura baja 10s (Toques)', unit: 'toques', step: '1', dir: 'higher', type: 'agility_reps', thresh: [45, 58, 70], placeholder: '55', badgeNote: 'Bajo Impacto', tip: 'Tamborileo ultrarrápido de pies en postura defensiva durante 10s.' }
],
sprint_10m: [
{ id: 'sprint_10m_std', label: 'Sprint lineal 10m (Cronómetro)', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [1.94, 1.82, 1.71], placeholder: '1.82', badgeNote: 'Cancha / Patio', tip: 'Aceleración lineal de 10 metros (largo de media cancha + 1m).' },
{ id: 'shuttle_5x2', label: 'Ida y vuelta 5m + 5m con freno seco', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [2.65, 2.45, 2.28], placeholder: '2.48', badgeNote: 'Espacio 5m', tip: 'Corre 5m, frena clavando el pie y regresa 5m a máxima velocidad.' },
{ id: 'shuttle_3x3', label: 'Ida y vuelta 3m + 3m + 3m (Total 9m en espacio corto)', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [3.10, 2.85, 2.60], placeholder: '2.88', badgeNote: 'Espacio 3m', tip: 'Tres tramos rápidos de 3 metros tocando línea en cada giro.' },
{ id: 'mountain_climbers_20s', label: 'Escaladores (Mountain Climbers) 20s (Capacidad Anaeróbica Core)', unit: 'reps', step: '1', dir: 'higher', type: 'agility_reps', thresh: [32, 42, 52], placeholder: '40', badgeNote: 'En Casa (Suelo)', tip: 'En posición de plancha, lleva rodillas al pecho lo más rápido posible.' },
{ id: 'high_knees_20s', label: 'Rodillas arriba (Skipping alto) continuo 20s (Frecuencia Anaeróbica)', unit: 'pasos', step: '1', dir: 'higher', type: 'agility_reps', thresh: [55, 70, 85], placeholder: '68', badgeNote: 'En el Sitio', tip: 'Alterna rodillas a la altura de la cadera sin parar durante 20s.' }
],
sprint_20m: [
{ id: 'sprint_20m_std', label: 'Sprint lanzado 20m (Cronómetro)', unit: 'seg', step: '0.01', dir: 'lower', type: 'sprint', thresh: [3.22, 3.04, 2.88], placeholder: '3.05', badgeNote: 'Cancha Completa', tip: 'De línea de fondo a línea de fondo (18m + 2m) a máxima velocidad.' },
{ id: 'suicidios_4x5m', label: 'Suicidios cortos 4 × 5m con cambio de dirección', unit: 'seg', step: '0.01', dir: 'lower', type: 'agility_time', thresh: [6.20, 5.75, 5.35], placeholder: '5.80', badgeNote: 'Espacio 5m', tip: '4 tramos de 5 metros ida y vuelta frenando con cadera baja.' },
{ id: 'shuttle_6x3m', label: 'Lanzadera corta 6 × 3m (Total 18m en pasillo/sala)', unit: 'seg', step: '0.01', dir: 'lower', type: 'agility_time', thresh: [6.80, 6.25, 5.75], placeholder: '6.30', badgeNote: 'Espacio 3m', tip: '6 tramos cortos de 3 metros ideales para patio o sala.' },
{ id: 'burpees_30s', label: 'Burpees atléticos sin flexión en 30s (Capacidad Glucolítica)', unit: 'reps', step: '1', dir: 'higher', type: 'agility_reps', thresh: [14, 18, 22], placeholder: '17', badgeNote: 'En Casa', tip: 'Baja a plancha, vuelve explosivo y da un salto corto arriba.' },
{ id: 'jumping_jacks_30s', label: 'Jumping Jacks continuos 30s (Resistencia Anaeróbica Base)', unit: 'reps', step: '1', dir: 'higher', type: 'agility_reps', thresh: [32, 42, 52], placeholder: '40', badgeNote: 'Nivel Iniciación', tip: 'Opción accesible de resistencia anaeróbica en cualquier espacio.' }
],
cuadrado_3x3: [
{ id: 'cuadrado_3x3_std', label: 'Test Cuadrado 3×3m frenos en 30s', unit: 'esquinas', step: '1', dir: 'higher', type: 'agility_reps', thresh: [14, 17, 20], placeholder: '16', badgeNote: 'Estándar Vóley', tip: 'Recorre el perímetro de un cuadrado de 3x3m frenando en cada esquina.' },
{ id: 'lateral_2m_30s', label: 'Desplazamiento lateral corto 2m en 30s (Toques)', unit: 'toques', step: '1', dir: 'higher', type: 'agility_reps', thresh: [18, 23, 28], placeholder: '22', badgeNote: 'Espacio 2m', tip: 'Desplázate lateralmente 2m de lado a lado tocando el suelo con la mano.' },
{ id: 'skater_jumps_30s', label: 'Saltos laterales de patinador (Skater Jumps) en 30s', unit: 'reps', step: '1', dir: 'higher', type: 'agility_reps', thresh: [24, 32, 40], placeholder: '30', badgeNote: 'En Casa', tip: 'Salta lateralmente de un pie al otro frenando 0.5s en cada apoyo.' },
{ id: 'estrella_4puntos_30s', label: 'Toques en estrella (Adelante-Atrás-Izq-Der) en 30s', unit: 'toques', step: '1', dir: 'higher', type: 'agility_reps', thresh: [22, 28, 34], placeholder: '26', badgeNote: 'Espacio 1.5m', tip: 'Desde el centro, da 1 paso rápido a cada punto cardinal y vuelve.' },
{ id: 'step_lateral_bajo_30s', label: 'Paso lateral rápido en postura defensiva 30s (Sin salto)', unit: 'pasos', step: '1', dir: 'higher', type: 'agility_reps', thresh: [30, 40, 50], placeholder: '38', badgeNote: 'Bajo Impacto', tip: 'Ideal si tienes molestias en rodillas o tobillos.' }
],
test_t: [
{ id: 'test_t_std', label: 'Test T Agilidad Vóley (Cronómetro)', unit: 'seg', step: '0.01', dir: 'lower', type: 'agility_time', thresh: [10.20, 9.60, 9.05], placeholder: '9.65', badgeNote: 'Estándar Cancha', tip: 'Corre al frente, desplaza lateral izquierda, derecha, centro y vuelve atrás.' },
{ id: 'shuttle_t_corto', label: 'Desplazamiento lateral 3m + salto bloqueo ida y vuelta', unit: 'seg', step: '0.01', dir: 'lower', type: 'agility_time', thresh: [5.40, 4.95, 4.55], placeholder: '5.00', badgeNote: 'Espacio 3m', tip: 'Desplázate 3m, salta a bloquear, vuelve 3m y salta a bloquear.' },
{ id: 'ida_vuelta_defensa_2m', label: 'Desplazamiento defensivo 2m ida y vuelta × 4 repeticiones', unit: 'seg', step: '0.01', dir: 'lower', type: 'agility_time', thresh: [6.50, 5.80, 5.20], placeholder: '5.90', badgeNote: 'Espacio 2m', tip: '4 viajes laterales de 2m tocando el suelo en cada extremo.' },
{ id: 'toques_linea_30s', label: 'Toques rápidos de pies sobre línea/escalón en 30s', unit: 'toques', step: '1', dir: 'higher', type: 'agility_reps', thresh: [42, 54, 66], placeholder: '52', badgeNote: 'En el Sitio', tip: 'Alterna punta de pie izquierdo y derecho sobre una línea lo más rápido posible.' },
{ id: 'giros_180_20s', label: 'Saltos con giro 180° controlado ida y vuelta en 20s', unit: 'giros', step: '1', dir: 'higher', type: 'agility_reps', thresh: [14, 19, 24], placeholder: '18', badgeNote: 'Coordinación', tip: 'Gira 180° en el aire, aterriza estable y devuelve el giro al otro lado.' }
],
pelota_tenis: [
{ id: 'toques_laterales', label: 'Desplazamiento lateral corto 2m + toque suelo en 30s', unit: 'toques', step: '1', dir: 'higher', type: 'agility_reps', thresh: [18, 23, 28], placeholder: '22', badgeNote: 'Sin Implementos', tip: 'No requiere pelota ni pared: desplázate 2m y toca el suelo.' },
{ id: 'drop_catch_balon', label: 'Soltar y atrapar balón/objeto antes del bote en 30s', unit: 'atrapadas', step: '1', dir: 'higher', type: 'agility_reps', thresh: [16, 21, 26], placeholder: '20', badgeNote: 'Cualquier Objeto', tip: 'Sostén un balón, botella o calcetín enrollado a la altura del hombro, suéltalo y atrápalo abajo.' },
{ id: 'tenis_pared', label: 'Reacción óculo-manual pelota contra pared 30s', unit: 'atrapadas', step: '1', dir: 'higher', type: 'agility_reps', thresh: [20, 25, 30], placeholder: '24', badgeNote: 'Con Pelota', tip: 'Lanza con una mano contra la pared a 1.5m y atrapa con la otra.' },
{ id: 'toque_hombros_reaccion_30s', label: 'Plancha alta con cambio rápido de apoyo en 30s', unit: 'toques', step: '1', dir: 'higher', type: 'agility_reps', thresh: [30, 42, 54], placeholder: '40', badgeNote: 'En el Sitio', tip: 'En plancha alta, alterna toques rápidos de mano al hombro contrario.' },
{ id: 'espejo_sombra_30s', label: 'Defensa en sombra: Split-Step + toque lateral en 30s', unit: 'reps', step: '1', dir: 'higher', type: 'agility_reps', thresh: [16, 22, 28], placeholder: '20', badgeNote: 'Gesto Vóley', tip: 'Haz un mini salto split-step y toca rápido derecha o izquierda.' }
],
reaccion_visual: [
{ id: 'reaccion_pantalla', label: 'Tiempo de reacción visual táctil en pantalla (ms)', unit: 'ms', step: '1', dir: 'lower', type: 'reaction_ms', thresh: [250, 215, 185], placeholder: '215', hasMiniTest: true, badgeNote: 'Test Táctil App', tip: 'Pulsa el botón de abajo y toca en cuanto cambie a verde.' },
{ id: 'caida_regla_cm', label: 'Test de caída de regla / palo (Distancia atrapada en cm)', unit: 'cm', step: '1', dir: 'lower', type: 'reaction_cm', thresh: [22, 16, 11], placeholder: '16', badgeNote: 'Con Regla/Palo', tip: 'Alguien suelta una regla entre tus dedos abiertos; mide los cm donde la atrapas.' },
{ id: 'reaccion_sonora_30s', label: 'Split-Step + caída controlada a defensa en 30s', unit: 'reps', step: '1', dir: 'higher', type: 'agility_reps', thresh: [12, 16, 20], placeholder: '15', badgeNote: 'Sin Pantalla', tip: 'Cuenta cuántas reacciones explosivas desde postura alta a baja logras en 30s.' }
],
rm_sentadilla: [
{ id: 'sq_bulgara_bw', label: 'Sentadilla Búlgara unilateral sin peso (Máx. reps/pierna)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [14, 22, 30], placeholder: '20', badgeNote: 'Estándar Sin Pesas', tip: 'Pie trasero apoyado en silla/sofá; baja profundo y sube con control.' },
{ id: 'sq_aire_45s', label: 'Sentadilla profunda al aire / silla (Máx. reps en 45s)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [22, 30, 38], placeholder: '28', badgeNote: 'Sin Silla', tip: 'Sentadillas completas rompiendo el paralelo durante 45 segundos.' },
{ id: 'zancadas_alt_45s', label: 'Zancadas atrás alternas estrictas (Máx. reps en 45s)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [20, 28, 36], placeholder: '26', badgeNote: 'Control Articular', tip: 'Paso atrás controlado hasta rozar el suelo con la rodilla trasera.' },
{ id: 'wall_sit_max', label: 'Sentadilla isométrica en pared 90° — Wall Sit (Tiempo máx.)', unit: 'seg', step: '5', dir: 'higher', type: 'core_reps', thresh: [60, 100, 150], placeholder: '95', badgeNote: 'Cuidado Rodilla', tip: 'Ideal si tienes molestia rotuliana o no puedes hacer sentadillas dinámicas.' },
{ id: 'box_squat_iniciacion', label: 'Sentarse y levantarse de silla sin impulso (Máx. en 45s)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [18, 25, 32], placeholder: '24', maxRank: 2, badgeNote: 'Nivel Iniciación', tip: 'Opción segura y controlada para principiantes o retorno tras lesión.' }
],
rm_pmr: [
{ id: 'glute_bridge_1p', label: 'Puente de Glúteo / Hip Thrust a 1 pierna con pausa 2s (Máx. reps/lado)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [16, 25, 34], placeholder: '24', badgeNote: 'Estándar Sin Pesas', tip: 'Tumbado boca arriba, empuja con un talón y sostén 2s arriba.' },
{ id: 'glute_bridge_2p', label: 'Puente de Glúteo bipodal con pausa 2s (Máx. reps en 45s)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [22, 32, 42], placeholder: '30', badgeNote: 'Iniciación / Lumbar', tip: 'Con ambos pies apoyados, ideal si aún no dominas el puente a 1 pierna.' },
{ id: 'good_morning_bw', label: 'Buenos días (Bisagra de cadera) sin peso pausado en 45s', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [18, 26, 34], placeholder: '24', badgeNote: 'De Pie', tip: 'Manos detrás de la cabeza, lleva cadera atrás manteniendo espalda recta.' },
{ id: 'hamstring_walkout', label: 'Caminata de talones para isquiotibiales en suelo (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [8, 14, 20], placeholder: '12', badgeNote: 'En Suelo', tip: 'Desde puente de glúteo, da pasos cortos adelante con talones y vuelve.' },
{ id: 'rdl_1p_equilibrio', label: 'Peso muerto a 1 pierna sin peso (Control + equilibrio/lado)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [12, 18, 25], placeholder: '16', badgeNote: 'Equilibrio + Cadena Post.', tip: 'Inclina el torso hacia adelante manteniendo cadera cuadrada.' }
],
rm_clean: [
{ id: 'triple_salto', label: 'Triple Salto Horizontal continuo a pies juntos (Potencia RFD)', unit: 'm', step: '0.05', dir: 'higher', type: 'triple_jump', thresh: [6.20, 7.05, 7.85], placeholder: '6.90', badgeNote: 'Potencia Máxima', tip: 'Encadena 3 saltos horizontales continuos midiendo la distancia total.' },
{ id: 'split_jump_20s', label: 'Saltos desde zancada alternos en 20s (Potencia-Resistencia Anaeróbica)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [14, 20, 26], placeholder: '18', badgeNote: 'Espacio Reducido', tip: 'Alterna piernas en el aire buscando máxima altura en cada repetición.' },
{ id: 'squat_jump_20s', label: 'Saltos verticales desde sentadilla (pausa 2s) en 20s (Capacidad Anaeróbica)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [8, 11, 14], placeholder: '10', badgeNote: 'En el Sitio', tip: 'Pausa 2s abajo y salta vertical al máximo; requiere solo 1m².' },
{ id: 'step_up_explosivo', label: 'Subidas alternas a escalón/silla en 30s (Resistencia Potencia Local)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [18, 25, 32], placeholder: '24', badgeNote: 'Bajo Impacto', tip: 'Empuja fuerte hacia arriba sobre un escalón firme sin impacto de caída.' },
{ id: 'sentadilla_rapida_20s', label: 'Sentadillas rápidas sin despegar pies 20s (Resistencia Velocidad Local)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [16, 22, 28], placeholder: '20', maxRank: 2, badgeNote: 'Cero Impacto / Iniciación', tip: 'Baja rápido y sube extendiendo tobillos en punta sin saltar.' }
],
rm_gemelo: [
{ id: 'gemelo_1p_bw', label: 'Elevación de talón a 1 pierna estricta sin peso (Máx. reps/lado)', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [22, 32, 42], placeholder: '30', badgeNote: 'Estándar Sin Pesas', tip: 'Apoya la punta del pie en suelo o escalón, sube al máximo y baja lento.' },
{ id: 'gemelo_2p_bw', label: 'Elevación de talones a 2 piernas pausada en 45s', unit: 'reps', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [28, 38, 48], placeholder: '35', badgeNote: 'Nivel Iniciación', tip: 'Con ambos pies a la vez, ideal si aún no llegas a 15 reps a 1 pierna.' },
{ id: 'pogo_jumps_20s', label: 'Pogo Jumps continuos en 20s (Rigidez Reactiva Prolongada)', unit: 'saltos', step: '1', dir: 'higher', type: 'lower_bw_reps', thresh: [28, 36, 44], placeholder: '34', badgeNote: 'Reactividad Aquiles', tip: 'Rebotes rápidos de tobillo sin doblar rodillas.' },
{ id: 'soleo_sentado_isometrico', label: 'Aguante isométrico en punta de pie a 1 pierna (Tiempo máx.)', unit: 'seg', step: '5', dir: 'higher', type: 'core_reps', thresh: [30, 50, 75], placeholder: '45', badgeNote: 'Cuidado Aquiles', tip: 'Mantén el talón lo más alto posible sin rebotar.' }
],
flexiones_palmada: [
{ id: 'pushup_estricta', label: 'Flexiones estrictas completas en suelo (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [15, 25, 36], placeholder: '22', badgeNote: 'Estándar Suelo', tip: 'Pecho toca casi el suelo y extensión completa de codos con cuerpo recto.' },
{ id: 'pushup_palmada', label: 'Flexiones explosivas / Drop Push-Up bajo sin palmada (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [10, 16, 24], placeholder: '15', badgeNote: 'Potencia Segura', tip: 'Empuja con máxima velocidad o realiza Drop Push-Up bajo (3.8–7.6 cm) sin palmada para proteger hombro y codo.' },
{ id: 'pushup_rodillas', label: 'Flexiones con rodillas apoyadas estrictas (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [14, 22, 32], placeholder: '20', maxRank: 3, badgeNote: 'Progresión Media', tip: 'Si aún no haces 10 flexiones completas, usa esta opción.' },
{ id: 'pushup_inclinada', label: 'Flexiones inclinadas manos en mesa/silla (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [15, 24, 34], placeholder: '22', maxRank: 2, badgeNote: 'Nivel Iniciación', tip: 'Cuanto más alta la superficie, más accesible resulta el ejercicio.' },
{ id: 'pushup_pared_30s', label: 'Flexiones rápidas contra pared en 30s (Cuidado hombro)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [22, 32, 42], placeholder: '30', maxRank: 2, badgeNote: 'Muy Suave / Hombro', tip: 'Opción de mínima carga articular si hoy tienes sobrecarga en hombro o muñeca.' }
],
rm_militar: [
{ id: 'pike_pushup', label: 'Flexiones en Pica / Pike Push-Ups estrictas (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [8, 14, 21], placeholder: '12', badgeNote: 'Estándar Hombro', tip: 'Cadera alta en V invertida, baja la cabeza hacia adelante entre las manos.' },
{ id: 'pike_inclinado', label: 'Flexiones en Pica suaves / manos en silla (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [10, 16, 24], placeholder: '14', maxRank: 3, badgeNote: 'Progresión Media', tip: 'Reduce el peso sobre los hombros apoyando manos en silla o banca.' },
{ id: 'hindu_pushup', label: 'Flexiones hindúes / inmersión controlada de hombro (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [8, 14, 20], placeholder: '12', badgeNote: 'Movilidad + Fuerza', tip: 'Combina empuje vertical y extensión torácica útil para el remate.' },
{ id: 'handstand_hold', label: 'Aguante isométrico en Pica o Pino contra pared (Tiempo máx.)', unit: 'seg', step: '5', dir: 'higher', type: 'core_reps', thresh: [25, 45, 70], placeholder: '40', badgeNote: 'Isométrico', tip: 'Sostén la posición invertida empujando fuerte el suelo con los hombros.' },
{ id: 'wall_slides_45s', label: 'Deslizamientos escapulares en pared (Wall Slides) en 45s', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [14, 20, 26], placeholder: '18', maxRank: 2, badgeNote: 'Cuidado Hombro / Iniciación', tip: 'Espalda y antebrazos pegados a la pared; ideal si tienes molestia de hombro.' }
],
rm_remo: [
{ id: 'ytw_suelo', label: 'Retracciones escapulares Y-T-W en suelo en 45s', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [18, 25, 32], placeholder: '24', badgeNote: 'Sin Implementos', tip: 'Boca abajo en el suelo, eleva brazos formando Y, T y W juntando escápulas.' },
{ id: 'superman_pulls', label: 'Tracciones escapulares prono con abdomen neutro (Prone Full Can / W-Pulls) en 45s', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [18, 26, 34], placeholder: '24', badgeNote: 'En Suelo (Neutro)', tip: 'Mantén el abdomen contraído sin hiperextender la zona lumbar mientras traccionas escápulas.' },
{ id: 'remo_mesa_toalla', label: 'Remo invertido bajo mesa firme o con toalla en puerta (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [10, 16, 24], placeholder: '15', badgeNote: 'En Casa', tip: 'Tira de tu pecho hacia el borde de una mesa resistente o toalla anclada.' },
{ id: 'dominadas', label: 'Dominadas estrictas en barra fija / parque (Máx. reps)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [7, 13, 19], placeholder: '12', badgeNote: 'Si hay Barra', tip: 'Sube hasta pasar la barbilla sin balanceo.' },
{ id: 'angel_suelo_45s', label: 'Ángeles de nieve inversos boca abajo en 45s (Salud escapular)', unit: 'reps', step: '1', dir: 'higher', type: 'upper_reps', thresh: [15, 22, 30], placeholder: '20', maxRank: 2, badgeNote: 'Nivel Iniciación', tip: 'Movimiento amplio y controlado para fortalecer manguito rotador y espalda alta.' }
],
lanzamiento_medball: [
{ id: 'plancha_toques_30s', label: 'Plancha alta con toque rápido de hombros en 30s', unit: 'toques', step: '1', dir: 'higher', type: 'core_reps', thresh: [30, 42, 54], placeholder: '40', badgeNote: 'Core Anti-Rotación', tip: 'Evita que la cadera se balancee mientras tocas hombro opuesto.' },
{ id: 'plancha_isometrica', label: 'Plancha frontal estricta sobre antebrazos (Tiempo máx.)', unit: 'seg', step: '5', dir: 'higher', type: 'core_reps', thresh: [45, 75, 110], placeholder: '70', badgeNote: 'Isométrico Core', tip: 'Glúteos y abdomen firmes formando una línea recta.' },
{ id: 'dead_bug_30s', label: 'Dead Bug alterno lento y controlado en 30s', unit: 'reps', step: '1', dir: 'higher', type: 'core_reps', thresh: [14, 20, 26], placeholder: '18', badgeNote: 'Protección Lumbar', tip: 'Zona lumbar siempre pegada al suelo mientras extiendes brazo y pierna contrarios.' },
{ id: 'v_ups_30s', label: 'Abdominales en V / Tijeras explosivas en 30s', unit: 'reps', step: '1', dir: 'higher', type: 'core_reps', thresh: [14, 21, 28], placeholder: '20', badgeNote: 'Potencia Látigo', tip: 'Simula el cierre abdominal explosivo del remate en el aire.' },
{ id: 'bird_dog_45s', label: 'Bird-Dog alterno con pausa 2s (Estabilidad lumbar en 45s)', unit: 'reps', step: '1', dir: 'higher', type: 'core_reps', thresh: [12, 18, 24], placeholder: '16', maxRank: 2, badgeNote: 'Nivel Iniciación / Lumbar', tip: 'En cuadrupedia, extiende brazo y pierna contrarios sin arquear la espalda.' }
]
};
const PILLARS_CONFIG = [
{
id: 'salto',
name: 'Pilar 1 — Salto y Alcance (Tus Marcas Actuales)',
shortName: 'Salto & Alcance',
icon: 'fa-arrow-up-from-ground-water',
color: '#22d3ee',
metrics: [
{ id: 'alcance_1m', label: 'Alcance parado 1 mano (Medido en pared)', unit: 'm', step: '0.01', dir: 'higher', type: 'height_rel', placeholder: '2.40', tip: 'De pie pegado a una pared, estira un brazo al máximo sin levantar talones.' },
{ id: 'alcance_2m', label: 'Alcance parado 2 manos (Medido en pared)', unit: 'm', step: '0.01', dir: 'higher', type: 'height_rel', placeholder: '2.38', tip: 'De pie frente a la pared, estira ambos brazos arriba como en bloqueo.' },
{ id: 'alcance_bloqueo', hasVariants: true },
{ id: 'salto_cmj', hasVariants: true },
{ id: 'salto_sj', label: 'Squat Jump estático con pausa 2s (SJ — Sin contramovimiento)', unit: 'cm', step: '0.5', dir: 'higher', type: 'cmj_pro', placeholder: '51', tip: 'Baja a 90°, mantén 2 segundos quieto y salta al máximo. Permite calcular tu Índice de Elasticidad (CMJ vs SJ).' },
{ id: 'salto_unipodal_izq', label: 'Salto vertical a 1 pierna — Izquierda (cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'jump_unipodal', thresh: [30, 36, 42], placeholder: '35', tip: 'Salto vertical despegando solo con pierna izquierda para detectar asimetría bilateral (>10%).' },
{ id: 'salto_unipodal_der', label: 'Salto vertical a 1 pierna — Derecha (cm)', unit: 'cm', step: '0.5', dir: 'higher', type: 'jump_unipodal', thresh: [30, 36, 42], placeholder: '36', tip: 'Salto vertical despegando solo con pierna derecha para detectar asimetría bilateral (>10%).' },
{ id: 'alcance_remate', hasVariants: true },
{ id: 'salto_carrera', hasVariants: true },
{ id: 'bono_carrera', label: 'Bono de batida (autocalculado)', unit: 'cm', step: '0.5', dir: 'higher', type: 'bonus', thresh: [7, 11, 15], readonly: true, placeholder: '10', tip: 'Diferencia automática entre tu salto con batida y tu salto estático.' },
{ id: 'broad_jump', hasVariants: true }
]
},
{
id: 'aceleracion',
name: 'Pilar 2 — Aceleración y Sprint (Con opciones en casa)',
shortName: 'Aceleración',
icon: 'fa-person-running',
color: '#34d399',
metrics: [
{ id: 'sprint_5m', hasVariants: true },
{ id: 'sprint_10m', hasVariants: true },
{ id: 'sprint_20m', hasVariants: true }
]
},
{
id: 'agilidad',
name: 'Pilar 3 — Agilidad y Reacción (Con variantes)',
shortName: 'Agilidad & Reacción',
icon: 'fa-shuffle',
color: '#fbbf24',
metrics: [
{ id: 'cuadrado_3x3', hasVariants: true },
{ id: 'test_t', hasVariants: true },
{ id: 'pelota_tenis', hasVariants: true },
{ id: 'reaccion_visual', hasVariants: true }
]
},
{
id: 'fuerza_inf',
name: 'Pilar 4 — Fuerza y Potencia Piernas (100% Sin Pesas)',
shortName: 'Fuerza Inferior',
icon: 'fa-bolt',
color: '#a78bfa',
metrics: [
{ id: 'rm_sentadilla', hasVariants: true },
{ id: 'rm_pmr', hasVariants: true },
{ id: 'rm_clean', hasVariants: true },
{ id: 'rm_gemelo', hasVariants: true }
]
},
{
id: 'fuerza_sup',
name: 'Pilar 5 — Fuerza Tren Superior y Core (100% Sin Pesas)',
shortName: 'Fuerza Superior',
icon: 'fa-hand-fist',
color: '#f472b6',
metrics: [
{ id: 'flexiones_palmada', hasVariants: true },
{ id: 'rm_militar', hasVariants: true },
{ id: 'rm_remo', hasVariants: true },
{ id: 'lanzamiento_medball', hasVariants: true }
]
}
];
const FULL_BODY_INJURY_ATLAS = {
// ===== TREN SUPERIOR =====
hombro: {
zone: 'hombro',
region: 'tren_superior',
name: 'Hombro / Manguito Rotador',
typeTag: 'Articulación & Tendón',
icon: 'fa-person-rays',
movements: [
'Al armar el brazo atrás antes de rematar (abducción + rotación externa)',
'Al golpear el balón arriba o sacar en salto',
'Al levantar el brazo lateralmente por encima del hombro',
'Al llevar la mano detrás de la espalda o dormir sobre ese lado'
],
generalPattern: 'Sobrecarga funcional del manguito rotador / tendón del supraespinoso o bíceps largo por volumen repetido de remates y saques.',
linkedMuscles: 'Infraespinoso, Redondo Menor, Subescapular, Serrato Anterior y Trapecio Inferior.',
strengtheningPlan: [
{ ex: 'Rotación externa de hombro a 90° (banda o mancuerna ligera)', dose: '3 × 15 reps (tempo lento 3s)', goal: 'Fortalece infraespinoso y redondo menor para centrar la cabeza del húmero.' },
{ ex: 'Wall Slides (deslizamientos escapulares en pared)', dose: '3 × 12 reps', goal: 'Activa y fortalece el serrato anterior para evitar pinzamiento subacromial.' },
{ ex: 'Elevaciones en Y-T-W tumbado boca abajo', dose: '3 × 10 reps cada letra', goal: 'Fortalece trapecio inferior y medio, clave para frenar el brazo tras el remate.' }
],
avoidText: 'Evita remates máximos, press militar pesado por encima de la cabeza y fondos profundos por 5–7 días.',
label: 'Sustituye empujes verticales y remate balístico por fortalecimiento de manguito rotador, serrato y trapecio inferior.'
},
escapula_dorsal: {
zone: 'escapula_dorsal',
region: 'tren_superior',
name: 'Escápula / Trapecio / Dorsal',
typeTag: 'Músculos Espalda Alta',
icon: 'fa-shield-halved',
movements: [
'Al juntar o abrir los omóplatos (escápulas) tras rematar',
'Pinchazo o nudo muscular entre la escápula y la columna',
'Al extender el brazo arriba para bloquear en la red',
'Al girar el cuello o inclinar el torso hacia el lado contrario'
],
generalPattern: 'Contractura / sobrecarga muscular periescapular (romboides, trapecio medio/inferior o dorsal ancho) por fatiga de desaceleración.',
linkedMuscles: 'Romboides Mayor/Menor, Trapecio Medio e Inferior, Serrato Anterior y Dorsal Ancho.',
strengtheningPlan: [
{ ex: 'Retracciones escapulares en cuadrupedia (Scapular Push-Ups)', dose: '3 × 15 reps', goal: 'Fortalece serrato y romboides mejorando el deslizamiento de la escápula.' },
{ ex: 'Remo horizontal con pausa isométrica de 2s atrás', dose: '3 × 12 reps', goal: 'Desarrolla resistencia excéntrica en trapecio medio y romboides.' },
{ ex: 'Pull-Over suave con control costal', dose: '3 × 12 reps', goal: 'Fortalece el dorsal ancho en rango largo sin compensar con la zona lumbar.' }
],
avoidText: 'Evita dominadas pesadas o tracciones máximas con fatiga.',
label: 'Activa ritmo escapulohumeral y fortalece romboides, trapecio medio y dorsal ancho.'
},
codo: {
zone: 'codo',
region: 'tren_superior',
name: 'Codo / Antebrazo / Epicóndilo',
typeTag: 'Articulación & Tendones',
icon: 'fa-bone',
movements: [
'Al hacer el látigo final de muñeca/codo en el remate o saque',
'Dolor en la cara interna (epitróclea) o externa (epicóndilo) del codo',
'Al agarrar objetos pesados, hacer dominadas o apretar fuerte',
'Al extender el codo por completo de forma rápida'
],
generalPattern: 'Tendinopatía por tracción en flexores/pronadores del antebrazo (epitrocleítis / "codo de atacante") o extensores.',
linkedMuscles: 'Pronador Redondo, Flexores y Extensores del Carpo, Supinador y Manguito Rotador (estabilizador proximal).',
strengtheningPlan: [
{ ex: 'Isométrico de flexión y extensión de muñeca (con mancuerna ligera o botella)', dose: '3 × 35s por lado', goal: 'Genera analgesia tendinosa y aumenta tolerancia de carga en epitróclea/epicóndilo.' },
{ ex: 'Pronosupinación lenta de antebrazo con codo a 90°', dose: '3 × 15 reps', goal: 'Fortalece pronador redondo y supinador, protagonistas del látigo de remate.' },
{ ex: 'Rotación externa de hombro con banda', dose: '3 × 15 reps', goal: 'Un hombro fuerte reduce la sobrecarga compensatoria que baja hacia el codo.' }
],
avoidText: 'Evita flexiones explosivas con palmada, dominadas supinas y golpeos con efecto excesivo.',
label: 'Elimina impacto balístico en brazos y fortalece flexores/extensores de antebrazo y pronadores.'
},
muneca_dedos: {
zone: 'muneca_dedos',
region: 'tren_superior',
name: 'Muñeca / Mano / Dedos',
typeTag: 'Articulación & Cápsula',
icon: 'fa-hand',
movements: [
'Al apoyar las palmas en el suelo para hacer flexiones o planchas',
'Al hacer toque de dedos (armado) o bloquear balones fuertes',
'Al doblar la muñeca hacia atrás (extensión) o hacia abajo',
'Rigidez o inflamación en articulación de algún dedo tras bloqueo'
],
generalPattern: 'Sobrecarga articular radiocarpiana o esguince capsular leve de dedos por impacto en bloqueo/armado.',
linkedMuscles: 'Flexores Profundos/Superficiales de los Dedos, Extensores del Carpo, Interóseos y Lumbricales.',
strengtheningPlan: [
{ ex: 'Extensión de dedos contra goma elástica', dose: '3 × 20 reps', goal: 'Equilibra la fuerza extensora frente al cierre constante del agarre y bloqueo.' },
{ ex: 'Agarre isométrico en pinza y puño neutro (Farmer Hold)', dose: '3 × 30s', goal: 'Fortalece flexores profundos y estabilizadores de la articulación de la muñeca.' },
{ ex: 'CARs (círculos lentos y controlados) de muñeca sin dolor', dose: '3 × 8 círculos/lado', goal: 'Mejora control neuromuscular en todo el rango articular.' }
],
avoidText: 'Evita apoyar la palma plana en el suelo en flexiones (usa puños neutros o apoyo elevado).',
label: 'Protege muñeca y dedos evitando hiperextensión y fortaleciendo flexores/extensores distales.'
},
pectoral_brazo: {
zone: 'pectoral_brazo',
region: 'tren_superior',
name: 'Pectoral / Bíceps / Tríceps',
typeTag: 'Músculos Brazo & Tórax',
icon: 'fa-dumbbell',
movements: [
'Al abrir el pecho y llevar el brazo atrás en la fase de armado (excéntrico)',
'Al empujar en flexiones o fondos en banca',
'Al flexionar o extender el codo contra resistencia',
'Sensación de tirantez o fatiga muscular en pecho o cara anterior del hombro'
],
generalPattern: 'Sobrecarga / microfatiga muscular en pectoral mayor, porción larga del bíceps o tríceps braquial.',
linkedMuscles: 'Pectoral Mayor/Menor, Bíceps Braquial, Tríceps Braquial, Serrato Anterior y Deltoides Posterior.',
strengtheningPlan: [
{ ex: 'Push-Up Plus (flexión inclinada con protracción final)', dose: '3 × 12 reps', goal: 'Fortalece pectoral y serrato anterior en rango seguro sin estrés anterior.' },
{ ex: 'Curl isométrico de bíceps y extensión de tríceps a 90°', dose: '3 × 30s cada uno', goal: 'Reconstruye capacidad de carga tendinosa y muscular sin impacto balístico.' },
{ ex: 'Pájaros posteriores (Rear Delt Fly)', dose: '3 × 15 reps', goal: 'Fortalece antagonistas posteriores para equilibrar la cadena de golpeo.' }
],
avoidText: 'Evita flexiones pliométricas, fondos profundos y aperturas con carga.',
label: 'Reduce carga de empuje balístico y fortalece la cadena pectoral-serrato-brazo de forma controlada.'
},
// ===== COLUMNA Y CORE =====
cuello_cervical: {
zone: 'cuello_cervical',
region: 'columna_core',
name: 'Cuello / Cervical / Trapecio Sup.',
typeTag: 'Articulación Cervical & Músculo',
icon: 'fa-head-side-virus',
movements: [
'Al mirar hacia arriba buscando el balón en bloqueo o armado',
'Al girar la cabeza rápido hacia un lado en defensa',
'Rigidez en la nuca o trapecio superior al terminar de jugar',
'Al mantener planchas o flexiones adelantando mucho la cabeza'
],
generalPattern: 'Sobrecarga cervical postural / tensión de trapecio superior y elevador de la escápula por hiperextensión mirando arriba.',
linkedMuscles: 'Flexores Cervicales Profundos (Largo del Cuello), Trapecio Inferior/Medio y Romboides.',
strengtheningPlan: [
{ ex: 'Chin Tucks (retracción cervical isométrica tumbado o en pared)', dose: '3 × 10 reps (5s hold)', goal: 'Fortalece flexores cervicales profundos y alivia la tensión del trapecio superior.' },
{ ex: 'Depresión escapular isométrica sentado o en soporte', dose: '3 × 25s', goal: 'Activa trapecio inferior para quitarle carga constante al cuello.' },
{ ex: 'Y-T-W escapular sin adelantar el mentón', dose: '3 × 12 reps', goal: 'Integra estabilidad cervical con fuerza de espalda alta.' }
],
avoidText: 'Evita cargas axiales sobre trapecios y ejercicios donde adelantes el mentón.',
label: 'Fortalece flexores cervicales profundos y trapecio inferior para descargar el cuello.'
},
toracica_costillas: {
zone: 'toracica_costillas',
region: 'columna_core',
name: 'Espalda Media / Torácica / Costillas',
typeTag: 'Columna Dorsal & Costillas',
icon: 'fa-ribs',
movements: [
'Al rotar el tronco para preparar un remate diagonal o paralelo',
'Al arquear la espalda hacia atrás en el aire antes de golpear',
'Al respirar profundo o toser tras una caída defensiva',
'Rigidez en la zona entre los omóplatos al inclinarte'
],
generalPattern: 'Restricción de movilidad torácica o sobrecarga muscular/costovertebral por rotación y extensión repetida en remate.',
linkedMuscles: 'Erectores Espinales Torácicos, Oblicuos Internos/Externos, Intercostales y Serrato Anterior.',
strengtheningPlan: [
{ ex: 'Open Books (rotación torácica tumbado de lado)', dose: '3 × 8 reps/lado', goal: 'Recupera rotación torácica limpia para no forzar las costillas ni la lumbar.' },
{ ex: 'Pallof Press anti-rotación (con banda o isométrico)', dose: '3 × 12 reps/lado', goal: 'Fortalece oblicuos y pared torácica para controlar giros explosivos en el aire.' },
{ ex: 'Extensión torácica controlada boca abajo (Cobra baja)', dose: '3 × 10 reps (3s)', goal: 'Fortalece erectores dorsales responsables de armar el arco de ataque.' }
],
avoidText: 'Evita giros balísticos con carga pesada mientras persista el pinchazo costal.',
label: 'Fortalece erectores torácicos y oblicuos anti-rotación mejorando movilidad dorsal.'
},
lumbar: {
zone: 'lumbar',
region: 'columna_core',
name: 'Zona Lumbar / Espalda Baja',
typeTag: 'Columna Lumbar & Paravertebrales',
icon: 'fa-spine',
movements: [
'Al arquear la espalda en el aire para rematar o sacar en salto',
'Al inclinarte hacia adelante o recoger balones bajos en defensa',
'Al aterrizar de varios saltos seguidos (compresión axial)',
'Rigidez en la cintura al levantarte o tras estar sentado'
],
generalPattern: 'Sobrecarga mecánica lumbar / fatiga de paravertebrales y cuadrado lumbar por hiperextensión aérea o aterrizajes.',
linkedMuscles: 'Multífidos, Transverso Abdominal, Oblicuos, Cuadrado Lumbar y Glúteo Mayor (motor principal de cadera).',
strengtheningPlan: [
{ ex: 'McGill Big 3: Bird-Dog (6s) + Plancha Lateral + Curl-Up', dose: '3 series por ejercicio', goal: 'Fortalece multífidos, cuadrado lumbar y transverso creando un cinturón natural.' },
{ ex: 'Puente de Glúteo con pausa isométrica de 3s arriba', dose: '3 × 15 reps', goal: 'Fortalece glúteo mayor para que absorba la extensión de cadera sin arquear la lumbar.' },
{ ex: 'Dead Bug anti-extensión lumbar', dose: '3 × 10 reps/lado', goal: 'Enseña al abdomen a frenar la hiperextensión lumbar durante el remate.' }
],
avoidText: 'Evita sentadillas con barra sobre espalda, peso muerto pesado y abdominales con tirón lumbar.',
label: 'Fortalece glúteo mayor, multífidos y core (McGill Big 3) eliminando carga axial lumbar.'
},
abdomen_core: {
zone: 'abdomen_core',
region: 'columna_core',
name: 'Abdomen / Oblicuos / Pared Core',
typeTag: 'Músculos Abdominales',
icon: 'fa-person-breastfeeding',
movements: [
'Al arquear el tronco atrás y cerrar rápido el abdomen en el remate',
'Al hacer abdominales en V (V-Ups) o elevaciones de piernas',
'Tirón lateral en las costillas bajas o flancos al rotar',
'Al toser, reír o hacer fuerza abdominal intensa'
],
generalPattern: 'Distensión / sobrecarga muscular de recto abdominal u oblicuos internos/externos por el gesto de látigo troncal.',
linkedMuscles: 'Transverso del Abdomen, Recto Abdominal, Oblicuos Internos/Externos y Diafragma.',
strengtheningPlan: [
{ ex: 'Respiración diafragmática 360° con activación de transverso', dose: '3 × 8 respiraciones lentas', goal: 'Recluta musculatura profunda sin traccionar fibras superficiales irritadas.' },
{ ex: 'Dead Bug isométrico de palanca corta (rodillas a 90°)', dose: '3 × 25s', goal: 'Fortalece recto abdominal y oblicuos en contracción isométrica segura.' },
{ ex: 'Plancha lateral con rodillas flexionadas', dose: '3 × 25s/lado', goal: 'Fortalece oblicuos y cadena lateral sin cizallamiento en costillas.' }
],
avoidText: 'Evita V-Ups explosivos, lanzamientos balísticos por encima de la cabeza e hiperextensión.',
label: 'Rehabilita transverso, recto abdominal y oblicuos mediante isometría controlada.'
},
// ===== CADERA Y MUSLO =====
cadera_gluteo: {
zone: 'cadera_gluteo',
region: 'cadera_muslo',
name: 'Cadera / Glúteo / Piramidal',
typeTag: 'Articulación Cadera & Glúteos',
icon: 'fa-person-walking',
movements: [
'Al bajar profundo en posición defensiva o sentadilla',
'Dolor profundo en el glúteo o lateral de la cadera al desplazarte',
'Al cruzar la pierna o girar sobre un pie en bloqueo',
'Molestia en el glúteo al estar sentado mucho tiempo'
],
generalPattern: 'Sobrecarga de glúteo medio / rotadores profundos (piramidal) o pinzamiento femoroacetabular en flexión profunda.',
linkedMuscles: 'Glúteo Medio, Glúteo Mayor, Glúteo Menor y Rotadores Profundos de Cadera (Piramidal/Obturadores).',
strengtheningPlan: [
{ ex: 'Clamshells (almejas) + Abducción lateral de cadera en pared', dose: '3 × 15 reps/lado', goal: 'Fortalece glúteo medio y menor para estabilizar la pelvis en desplazamientos.' },
{ ex: 'Puente de Glúteo Unilateral', dose: '3 × 12 reps/lado', goal: 'Desarrolla fuerza extensora en glúteo mayor descargando el piramidal.' },
{ ex: 'Transiciones de movilidad activa 90/90 de cadera', dose: '3 × 8 cambios lentos', goal: 'Fortalece rotadores internos y externos en todo el rango articular.' }
],
avoidText: 'Evita sentadillas por debajo de 90° si generan pinzamiento anterior en la ingle/cadera.',
label: 'Fortalece glúteo medio, glúteo mayor y rotadores profundos de cadera.'
},
ingle_aductor: {
zone: 'ingle_aductor',
region: 'cadera_muslo',
name: 'Ingle / Aductores / Pubis',
typeTag: 'Músculos Aductores & Pubis',
icon: 'fa-arrows-left-right',
movements: [
'Al abrir mucho las piernas en una defensa lateral o rescate',
'Al frenar de golpe tras un desplazamiento lateral de bloqueo',
'Al apretar las rodillas hacia adentro o cruzar la pierna',
'Tirantez en la cara interna del muslo cerca de la ingle'
],
generalPattern: 'Sobrecarga / tendinopatía de aductores (zona inguinal) por frenados laterales repetidos en cancha.',
linkedMuscles: 'Aductor Largo/Mayor/Corto, Pectíneo, Grácil, Oblicuos Inferiores y Glúteo Medio.',
strengtheningPlan: [
{ ex: 'Aducción isométrica apretando balón/almohada entre rodillas', dose: '4 × 30s (70% esfuerzo)', goal: 'Analgesia inmediata del tendón aductor y activación sin estiramiento.' },
{ ex: 'Plancha lateral Copenhagen de palanca corta (rodilla apoyada)', dose: '3 × 20s/lado', goal: 'Fortalece aductores y oblicuos inferiores que estabilizan la sínfisis púbica.' },
{ ex: 'Monster Walks / pasos laterales cortos con banda', dose: '3 × 12 pasos/lado', goal: 'Fortalece glúteo medio para compartir la carga de frenado lateral.' }
],
avoidText: 'Evita aperturas laterales amplias (Skater Hops agresivos) y zancadas laterales profundas en fase aguda.',
label: 'Fortalece aductores, oblicuos inferiores y glúteo medio mediante isometría y palanca corta.'
},
cuadriceps_flexor: {
zone: 'cuadriceps_flexor',
region: 'cadera_muslo',
name: 'Cuádriceps / Flexores Cadera (Psoas)',
typeTag: 'Músculos Anteriores Muslo',
icon: 'fa-bolt',
movements: [
'Al frenar el cuerpo en el penúltimo paso de batida',
'Al subir la rodilla rápido en sprint o salto vertical',
'Tirantez en la parte frontal del muslo o pliegue de la cadera',
'Al estirar el talón hacia el glúteo'
],
generalPattern: 'Sobrecarga excéntrica de recto femoral / vastos o acortamiento del psoas ilíaco por postura defensiva.',
linkedMuscles: 'Recto Femoral, Vasto Lateral/Medial, Iliopsoas, Glúteo Mayor y Core Anterior.',
strengtheningPlan: [
{ ex: 'Wall Sit isométrico a 60° (sentadilla en pared)', dose: '3 × 40s', goal: 'Fortalece cuádriceps sin impacto excéntrico brusco.' },
{ ex: 'Elevación isométrica de rodilla por encima de 90° (Psoas March)', dose: '3 × 20s/lado', goal: 'Fortalece el iliopsoas en acortamiento donde suele estar débil y tenso.' },
{ ex: 'Puente de glúteo con retroversión pélvica', dose: '3 × 15 reps', goal: 'Fortalece glúteo mayor para relajar por inhibición recíproca el flexor de cadera.' }
],
avoidText: 'Evita bajadas excéntricas lentas de 4s con mucha carga y drop jumps altos.',
label: 'Fortalece cuádriceps e iliopsoas en rango seguro equilibrando con glúteo mayor.'
},
isquiotibiales: {
zone: 'isquiotibiales',
region: 'cadera_muslo',
name: 'Isquiotibiales (Muslo Posterior)',
typeTag: 'Músculos Posteriores Muslo',
icon: 'fa-person-running',
movements: [
'Al hacer un sprint corto o arrancar explosivo hacia un balón',
'Al inclinarte hacia adelante con piernas semirrígidas (bisagra)',
'Al frenar tras una carrera hacia adelante',
'Pinchazo o tirantez en la parte de atrás del muslo al estirar'
],
generalPattern: 'Sobrecarga o distensión muscular de isquiotibiales (bíceps femoral / semitendinoso) en fase de tracción/frenado.',
linkedMuscles: 'Bíceps Femoral, Semitendinoso, Semimembranoso, Glúteo Mayor y Sóleo.',
strengtheningPlan: [
{ ex: 'Puente de glúteo isométrico con talones adelantados (rodilla a ~120°)', dose: '4 × 30s', goal: 'Fortalece isquiotibiales en posición media sin riesgo de sobreestiramiento.' },
{ ex: 'Bisagra de cadera controlada (Buenos Días / Peso Muerto Rumano tempo 4-1-2)', dose: '3 × 10 reps', goal: 'Reconstruye tolerancia excéntrica controlada en fibras posteriores.' },
{ ex: 'Empuje de cadera unilateral (Single-Leg Glute Bridge)', dose: '3 × 12 reps/lado', goal: 'Fortalece glúteo mayor para evitar que los isquios hagan todo el trabajo de arranque.' }
],
avoidText: 'Evita sprints al 100%, deslizamientos excéntricos agresivos y estiramientos balísticos forzados.',
label: 'Fortalece isquiotibiales y glúteo mayor mediante isometría y excéntrico controlado.'
},
// ===== RODILLA, PIERNA Y PIE =====
rodilla: {
zone: 'rodilla',
region: 'rodilla_pie',
name: 'Rodilla / Tendón Rotuliano / Menisco',
typeTag: 'Articulación & Tendón Rotuliano',
icon: 'fa-bone',
movements: [
'Al saltar o despegar en la batida de remate/bloqueo',
'Al aterrizar o frenar brusco tras un salto',
'Dolor localizado justo debajo de la rótula al presionar o bajar escaleras',
'Molestia o bloqueo al girar con el pie apoyado o doblar profundo'
],
generalPattern: 'Tendinopatía rotuliana reactiva ("rodilla del saltador") o irritación femororrotuliana por alto volumen de saltos.',
linkedMuscles: 'Cuádriceps (Vasto Medial y Lateral), Glúteo Medio, Glúteo Mayor y Sóleo (absorción de caída).',
strengtheningPlan: [
{ ex: 'Spanish Squat o Wall Sit Isométrico a 60°', dose: '4 × 45s (2 min descanso)', goal: 'Reduce dolor tendinoso rotuliano y fortalece el cuádriceps sin impacto.' },
{ ex: 'Abducción lateral de cadera / Monster Walks', dose: '3 × 15 reps/lado', goal: 'Fortalece glúteo medio para evitar que la rodilla colapse hacia adentro (valgo) al caer.' },
{ ex: 'Elevación de talones con rodilla doblada (Sóleo)', dose: '3 × 15 reps', goal: 'Un sóleo fuerte absorbe gran parte de la fuerza de aterrizaje antes de llegar a la rodilla.' }
],
avoidText: 'Evita Depth Jumps, Drop Landings y rebotes profundos de alta carga excéntrica.',
label: 'Fortalece cuádriceps (isometría 60°), glúteo medio y sóleo para descargar la rodilla.'
},
gemelo_soleo: {
zone: 'gemelo_soleo',
region: 'rodilla_pie',
name: 'Gemelo / Sóleo / Tibial (Pantorrilla)',
typeTag: 'Músculos Pantorrilla & Tibia',
icon: 'fa-socks',
movements: [
'Al hacer rebotes rápidos de tobillo (Pogo Jumps) o saltar a la comba',
'Al empujar con la punta del pie en el despegue o sprint',
'Dolor en el borde interno de la espinilla (periostitis tibial) al correr/saltar',
'Rigidez o tirantez en el gemelo al bajar el talón en un escalón'
],
generalPattern: 'Sobrecarga del tríceps sural (gastrocnemio/sóleo) o periostitis tibial por impactos repetidos en cancha dura.',
linkedMuscles: 'Sóleo, Gastrocnemio (Gemelo Medial/Lateral), Tibial Anterior y Tibial Posterior.',
strengtheningPlan: [
{ ex: 'Isométrico de sóleo con rodilla flexionada a 45°', dose: '3 × 40s', goal: 'Fortalece específicamente el sóleo, principal absorbedor de impacto vertical.' },
{ ex: 'Elevaciones de talón lentas (3s subir, 2s arriba, 3s bajar)', dose: '3 × 12 reps', goal: 'Remodela y fortalece el complejo gemelo-sóleo sin estrés balístico.' },
{ ex: 'Elevaciones de punta de pie apoyado en pared (Tibialis Raises)', dose: '3 × 20 reps', goal: 'Fortalece el tibial anterior para frenar la caída del pie y prevenir periostitis.' }
],
avoidText: 'Evita Pogo Jumps rápidos (<200ms) y saltos reactivos continuos en punta de pie.',
label: 'Fortalece sóleo, gastrocnemio y tibial anterior con cargas lentas e isométricas.'
},
tobillo: {
zone: 'tobillo',
region: 'rodilla_pie',
name: 'Tobillo / Tendón de Aquiles',
typeTag: 'Articulación & Tendón Aquiles',
icon: 'fa-shoe-prints',
movements: [
'Rigidez o dolor en el tendón de Aquiles al empezar a moverte o saltar',
'Sensación de inestabilidad o molestia lateral tras torcedura previa',
'Al aterrizar sobre un pie o cambiar de dirección rápido',
'Al llevar la rodilla hacia adelante sobre la punta del pie (dorsiflexión)'
],
generalPattern: 'Tendinopatía aquílea reactiva o inestabilidad lateral post-esguince (peroneos/ligamento peroneoastragalino).',
linkedMuscles: 'Peroneos Largo y Corto (estabilidad lateral), Tibial Posterior, Sóleo y Gastrocnemio.',
strengtheningPlan: [
{ ex: 'Eversión de tobillo contra banda o resistencia manual', dose: '3 × 15 reps/lado', goal: 'Fortalece los músculos peroneos, principales protectores frente a esguinces por inversión.' },
{ ex: 'Isométrico en punta de pie a 1 pierna (tendón de Aquiles)', dose: '3 × 35s/lado', goal: 'Aumenta rigidez saludable y tolerancia de carga del tendón de Aquiles.' },
{ ex: 'Equilibrio unipodal con alcance en estrella (Y-Balance)', dose: '3 × 30s/lado', goal: 'Entrena reflejos propioceptivos de tobillo y cadera para caídas en red.' }
],
avoidText: 'Evita pliometría lateral brusca y caídas desde altura.',
label: 'Fortalece peroneos, tibial posterior y tríceps sural para blindar tobillo y Aquiles.'
},
pie_fascia: {
zone: 'pie_fascia',
region: 'rodilla_pie',
name: 'Pie / Planta / Fascia Plantar / Dedos',
typeTag: 'Arco Plantar & Articulaciones Pie',
icon: 'fa-footprints',
movements: [
'Dolor punzante en el talón o arco del pie en los primeros pasos del día',
'Molestia en la planta del pie al despegar en punteras o frenar',
'Dolor en la base del dedo gordo al impulsar hacia adelante',
'Fatiga o calambre en la bóveda plantar tras entrenar'
],
generalPattern: 'Fascitis / fasciopatía plantar por sobrecarga de tracción en el arco longitudinal del pie.',
linkedMuscles: 'Musculatura Intrínseca Plantar (Abductor del Hallux, Flexor Corto de los Dedos), Tibial Posterior y Sóleo.',
strengtheningPlan: [
{ ex: 'Protocolo Rathleff (elevación de talón con toalla enrollada bajo los dedos)', dose: '3 × 35s isométrico / 12 reps lentas', goal: 'Fortalece la fascia plantar y el flexor corto de los dedos mediante mecanismo de molinete.' },
{ ex: 'Short Foot (acortamiento activo del arco plantar sin encoger dedos)', dose: '3 × 10 reps (5s hold)', goal: 'Fortalece los músculos intrínsecos que sostienen la bóveda plantar.' },
{ ex: 'Elevación de talón presionando bola entre tobillos', dose: '3 × 12 reps', goal: 'Activa y fortalece el tibial posterior, sostén clave del arco interno.' }
],
avoidText: 'Evita saltos descalzo o rebotes repetidos en superficies rígidas.',
label: 'Fortalece musculatura intrínseca del pie, tibial posterior y sóleo (Protocolo Rathleff).'
}
};
function getExerciseAlternativesMap(ctx) {
const { sqLoad, pmrLoad, cleanLoad, milLoad, remLoad, hasBands, hasBench, hasFreeWeights, dbOrPlateLabel } = ctx;
return {
d1_mob: [
{
name: 'Flow de cadera 90/90 + movilidad torácica en cuadrupedia y dorsiflexión tobillo',
sets: '8-10 min',
rest: 'Continuo',
load: 'Peso Corp.',
cue: 'Transiciones lentas 90/90 de cadera, rotaciones torácicas abiertas y empuje de rodilla sobre punta del pie.'
},
{
name: 'Zancada profunda World Greatest Stretch + Monster Walks / activación glúteo medio',
sets: '3 rondas x 45s',
rest: 'Continuo',
load: hasBands ? 'Banda + Peso Corp.' : 'Peso Corp.',
cue: 'Abre el pecho hacia la pierna adelantada y activa cadera/glúteo medio antes de saltar.'
}
],
d1_spd: [
{
name: 'Salida explosiva desde Split-Step o caída adelante (3–4 m) con freno seco',
sets: '5 series x 4 m (esfuerzo 1.5s)',
rest: '75 seg',
load: 'Peso Corp. Aláctico',
cue: 'Proyección horizontal pura sin saltitos previos en el sitio; pausa completa ≥1:12.'
},
{
name: 'Desplazamiento lateral defensivo 3m con freno en 2 tiempos ante señal visual (2.5–3s)',
sets: '5 series x 3 m (esfuerzo 2.5s)',
rest: '75 seg',
load: 'Peso Corp. Aláctico',
cue: 'Centro de gravedad bajo y lectura visual externa sin cruzar los pies.'
}
],
d1_plyo1: [
{
name: 'Saltos con contramovimiento (CMJ) con reseteo de 3s de pie entre repeticiones',
sets: '3 series x 5 reps',
rest: '120 seg',
load: 'Peso Corp.',
contactsPerSet: 5,
cue: 'Cada salto al 100% de intención; resetea postura de pie 3 segundos antes del siguiente.'
},
{
name: 'Spanish Squat / Wall Sit Isométrico 60–90° (Analgesia Tendón Rotuliano)',
sets: '4 series x 45 seg',
rest: '60 seg',
load: 'Isométrico',
contactsPerSet: 0,
cue: 'Espalda pegada a la pared y presión constante sobre toda la planta del pie.'
},
{
name: 'Subidas explosivas al cajón/banca (Step-Up Jumps alternos)',
sets: '3 series x 5/lado',
rest: '120 seg',
load: 'Peso Corp.',
contactsPerSet: 10,
reqEquip: 'banca_cajon',
cue: 'Impulsa con la pierna de arriba buscando máxima altura y aterriza suave.'
}
],
d1_plyo2: [
{
name: 'Saltos laterales rápidos sobre línea (Skater hops reactivos <210ms)',
sets: '3 series x 8 reps',
rest: '120 seg',
load: 'Peso Corp.',
contactsPerSet: 8,
cue: 'Rebote rápido de tobillo lado a lado manteniendo tronco estable.'
},
{
name: 'Equilibrio unipodal + elevación isométrica de tobillo (Sin impacto)',
sets: '3 series x 30s/lado',
rest: '60 seg',
load: 'Peso Corp.',
contactsPerSet: 0,
cue: 'Ideal si hay fatiga en tendón de Aquiles o superficie dura.'
},
{
name: 'Pogo Jumps bilaterales de tobillo (<200ms contacto)',
sets: '3 series x 10 reps',
rest: '120 seg',
load: 'Peso Corp.',
contactsPerSet: 10,
cue: 'Contacto ultra breve en metatarso con rodillas casi extendidas.'
}
],
d1_shock: [
{
name: 'Saltos horizontales (Broad Jumps) individuales con recepción silenciosa',
sets: '3 series x 4 reps',
rest: '150 seg',
load: 'Peso Corp.',
contactsPerSet: 4,
cue: 'Proyecta cadera hacia adelante y amortigua en posición atlética sin ruido.'
},
{
name: 'Saltos laterales explosivos con invasión de bloqueo en red',
sets: '3 series x 3/lado',
rest: '150 seg',
load: 'Peso Corp.',
contactsPerSet: 6,
cue: 'Desplazamiento lateral rápido + freno en 2 tiempos y extensión vertical de brazos.'
},
{
name: 'Sentadilla isométrica + subida explosiva sin despegue (Sin impacto)',
sets: '3 series x 5 reps',
rest: '120 seg',
load: 'Sin impacto',
contactsPerSet: 0,
cue: 'Alternativa sin salto cuando hay dolor tendinoso o cancha muy dura.'
}
],
d1_oly: [
{
name: 'Tirón Alto desde Colgante (Hang High Pull) o Jump Shrugs (60–80% 1RM, sin recepción)',
sets: '3 series x 4 reps',
rest: '150 seg',
load: cleanLoad,
contactsPerSet: 0,
reqFreeWeights: true,
cue: 'Derivado de halterofilia sin recepción: triple extensión máxima RFD sin estresar muñecas ni hombros.'
},
{
name: 'Saltos explosivos desde zancada (Split Squat Jumps alternos)',
sets: '3 series x 4/lado',
rest: '150 seg',
load: 'Peso Corp. Máx Vel.',
contactsPerSet: 8,
cue: 'Cambia de pierna en el aire con máxima potencia de cadera y tobillo.'
},
{
name: 'Subidas explosivas a escalón/silla alternas (Bajo impacto)',
sets: '3 series x 6/lado',
rest: '120 seg',
load: 'Peso Corp.',
contactsPerSet: 0,
reqEquip: 'banca_cajon',
cue: 'Acelera la subida al máximo y controla el descenso en 2 segundos.'
}
],
d1_sq: [
{
name: 'Sentadilla Trasera / Frontal / Barra Hexagonal bilateral (75–85% 1RM, RIR 2)',
sets: '4 series x 4-6 reps',
rest: '165 seg',
load: sqLoad,
reqFreeWeights: true,
cue: 'Fuerza máxima bilateral de base para potenciar bloqueo, batida bilateral y respuesta PAPE.'
},
{
name: 'Sentadilla Búlgara unilateral (bajada controlada + subida explosiva)',
sets: '4 series x 6-8/lado',
rest: '135 seg',
load: hasFreeWeights ? sqLoad : 'Autocarga controlada',
cue: 'Pie trasero apoyado en banca/silla; rodilla alineada con segundo dedo del pie.'
},
{
name: 'Zancadas atrás alternas con impulso potente (Protección rodilla y lumbar)',
sets: '4 series x 8/lado',
rest: '90 seg',
load: hasFreeWeights ? sqLoad : 'Peso Corp.',
cue: 'Tibia delantera vertical para minimizar estrés rotuliano y cargar glúteo/cuádriceps.'
}
],
d1_post: [
{
name: 'Nordic Hamstring Exercise (excéntrico controlado o asistido con banda, 2–3x4-6)',
sets: '3 series x 5 reps',
rest: '120 seg',
load: hasBands ? 'Asistido Banda / Excéntrico' : 'Excéntrico Controlado',
cue: 'Máxima activación bíceps femoral (~76.8% MVIC) para blindar isquiotibiales en frenadas.'
},
{
name: `Peso Muerto Rumano a 1 pierna con ${dbOrPlateLabel} + Talones 1 pierna`,
sets: '4x8/lado + 3x12',
rest: '120 seg',
load: pmrLoad,
reqFreeWeights: true,
cue: 'Cadera cuadrada, espalda neutra y estiramiento controlado de isquiotibiales.'
},
{
name: 'Deslizamiento excéntrico de isquiotibiales (Sliding Leg Curl unilateral)',
sets: '3 series x 8 reps',
rest: '90 seg',
load: 'Peso Corp.',
cue: 'Mantén cadera elevada mientras extiendes talones lentamente (~70.5% MVIC).'
}
],
d2_mob: [
{
name: 'Modified Cross-Body Stretch (escápula estabilizada 3x30s) + Rotaciones torácicas libro abierto',
sets: '6-8 min',
rest: 'Continuo',
load: 'Peso Corp.',
cue: 'Gana rotación interna glenohumeral (GIRD) y rotación dorsal sin pinzamiento subacromial.'
},
{
name: 'Modified Sleeper Stretch (tronco rotado 20–30° atrás, 3x30s) + Wall Slides serrato',
sets: '6-8 min',
rest: 'Continuo',
load: 'Peso Corp.',
cue: 'Evita compresión anterior de hombro manteniendo el húmero en plano escapular.'
}
],
d2_agi: [
{
name: 'Desplazamientos reactivos 2–4 m en área 3×3 m ante señal visual externa (2.5–4s)',
sets: '5 series x 3-4s',
rest: '75 seg',
load: 'Peso Corp. Reactivo',
cue: 'Acoplamiento percepción-acción específico de cancha 9×9 m con pausa aláctica ≥1:15.'
},
{
name: 'Cuadrado 3×3 m con freno lateral en 2 tiempos y recuperación aláctica (4–5s)',
sets: '5 series x 4-5s',
rest: '90 seg',
load: 'Peso Corp.',
cue: 'Mecánica de frenado bajo sin cruzar los pies y recuperación completa de PCr.'
}
],
d2_react: [
{
name: 'Reacción visual en suelo: Split-Step + desplazamiento 2–3 m a señal (3–4s máx.)',
sets: '5 series x 3-4 seg',
rest: '75 seg',
load: 'Peso Corp. Aláctico',
cue: 'Postura baja de defensa; reacciona desde el primer milisegundo con pausa ≥1:15.'
},
{
name: 'Activación óculo-manual opcional: Pelota de tenis contra pared / Drop & Catch (lúdico)',
sets: '3 series x 15 seg',
rest: '60 seg',
load: 'Balón / Pelota',
cue: 'Activación coordinativa opcional fuera del bloque principal de agilidad corporal.'
}
],
d2_app: [
{
name: 'Salto de bloqueo lateral con paso cruzado y freno en 2 tiempos',
sets: '3 series x 4/lado',
rest: '150 seg',
load: 'Peso Corp.',
contactsPerSet: 8,
cue: 'Frena paralelo a la red sin invadir y proyecta manos firmes hacia arriba.'
},
{
name: 'Desplazamiento defensivo 3m + caída controlada y recuperación explosiva (3–4s)',
sets: '4 series x 4 reps',
rest: '90 seg',
load: 'Peso Corp.',
contactsPerSet: 0,
cue: 'Defiende abajo, amortigua con manos/pecho y vuelve de pie al instante.'
}
],
d2_up1: [
{
name: 'Landmine Press a 1 mano (plano escapular seguro para atacantes)',
sets: '4 series x 8/lado',
rest: '105 seg',
load: milLoad,
reqFreeWeights: true,
cue: 'Empuje diagonal en plano escapular que minimiza pinzamiento subacromial en rematadores.'
},
{
name: 'Push-Up Plus dinámico en superficie elevada + Rotación externa hombro',
sets: '4x10 + 3x15',
rest: '90 seg',
load: hasBands ? 'Elástico / Peso Corp.' : 'Peso Corp.',
cue: 'Activa serrato anterior sin elevar ratio Trapecio Superior/Serrato ni comprimir hombro.'
},
{
name: `Press Militar de pie controlado con ${dbOrPlateLabel} (solo sin historial de hombro)`,
sets: '4 series x 8 reps',
rest: '120 seg',
load: milLoad,
reqFreeWeights: true,
cue: 'Glúteos y abdomen firmes; empuja vertical sin arquear la zona lumbar.'
}
],
d2_up2: [
{
name: `Remo inclinado a 1 mano con ${dbOrPlateLabel} + Rotación externa excéntrica manguito`,
sets: '4x10/lado + 3x12',
rest: '90 seg',
load: remLoad,
reqFreeWeights: true,
cue: 'Ubica los excéntricos de manguito al final del bloque superior para no pre-fatigar el hombro.'
},
{
name: 'Dominadas estrictas / Remo invertido bajo mesa o barra + Y-T-W',
sets: '4 series x 6-10 reps',
rest: '90 seg',
load: 'Peso Corp.',
reqEquip: 'barra_dominadas',
cue: 'Pecho hacia la barra juntando escápulas abajo y atrás.'
},
{
name: 'Prone Full Can / Retracciones escapulares Y-T-W-L con abdomen neutro',
sets: '4 series x 15 reps',
rest: '60 seg',
load: 'Sin implementos',
cue: 'Eleva pulgares hacia el techo manteniendo raquis lumbar neutro sin hiperextender.'
}
],
d2_core: [
{
name: 'Pallof Press explosivo anti-rotación + Dead Bug con columna neutra',
sets: '3x12/lado + 3x12/lado',
rest: '45 seg',
load: hasBands ? 'Banda Elástica' : 'Peso Corp.',
cue: 'Protege los discos lumbares evitando flexión balística repetida; estabilidad total en el aire.'
},
{
name: 'McGill Big 3 (Bird-Dog pausa 5s, Plancha lateral, Curl-Up neutro)',
sets: '3 series x 30s/lado',
rest: '45 seg',
load: 'Peso Corp.',
cue: 'Estabilidad lateral y anti-rotación clave para rematar en el aire sin estrés discal.'
}
],
d2_bal: [
{
name: 'Lanzamiento de Balón Medicinal Overhead / Slam con columna neutra (3–5 kg)',
sets: '4 series x 6 reps',
rest: '120 seg',
load: 'Balón Medicinal 3-5 kg',
cue: 'Puente electromiográfico validado hacia el remate; acelera desde cadera y tronco.'
},
{
name: 'Drop Push-Ups bajos (3.8–7.6 cm) sin palmada o Flexiones explosivas manos en suelo',
sets: '4 series x 6 reps',
rest: '105 seg',
load: 'Peso Corp. Explosivo',
cue: 'Acelera el empuje sin despegar alto ni golpear palmas para evitar sobrecarga asimétrica.'
},
{
name: 'Flexiones inclinadas rápidas en banca/pared + Látigo de brazo en sombra (Iniciación)',
sets: '4 series x 8 reps',
rest: '90 seg',
load: 'Nivel Iniciación',
cue: 'Alta velocidad de empuje sin sobrecargar muñecas ni manguito rotador.'
}
],
d3_uni: [
{
name: 'Zancadas atrás excéntricas (bajada 3s) + Puente de Glúteo a 1 pierna',
sets: '3 series x 8/lado',
rest: '90 seg',
load: 'Peso Corp. Unilateral',
cue: 'Controla la estabilidad de rodilla y cadera en cada apoyo unilateral.'
},
{
name: 'Step-Up controlado a banca/cajón alto + Peso Muerto a 1 pierna',
sets: '3 series x 8/lado',
rest: '90 seg',
load: hasFreeWeights ? sqLoad : 'Peso Corp.',
reqEquip: 'banca_cajon',
cue: 'Sube sin impulsarte con la pierna de abajo; trabaja fuerza pura unilateral.'
}
],
d4_pap: [
{
name: 'Press Isométrico (5s) + Lanzamiento Balón Medicinal Overhead / Drop Push-Up bajo sin palmada',
sets: '4 series x (5s + 5)',
rest: '150 seg',
load: 'Contraste Balístico Seguro',
cue: 'Tras la isometría, acelera el lanzamiento o empuje sin impacto asimétrico de palmada.'
},
{
name: `Press explosivo con ${hasFreeWeights ? dbOrPlateLabel : 'banda'} + Látigo de remate a máxima velocidad`,
sets: '4 series x (6 + 6)',
rest: '150 seg',
load: milLoad,
cue: 'Transfiere la fuerza de empuje directamente a la velocidad de brazo.'
}
],
prehab_rodilla: [
{
name: 'Spanish Squat / Sentadilla isométrica en pared 60° (3x45s) + HSR lento 6-8RM',
sets: '3x45s + 3x6-8RM',
rest: '90 seg',
load: 'Analgesia + Carga >70% 1RM',
cue: 'Mínimo 8–12 semanas de carga HSR progresiva (monitoreo 24h) antes de volver a Depth Jumps.',
isPrehab: true
}
],
prehab_hombro: [
{
name: 'Rotación externa a 0° abducción con toalla bajo brazo + Y-T-W-L + Wall Slides serrato',
sets: '3 series x 15 reps',
rest: '45 seg',
load: 'Peso Corp. / Banda Suave',
cue: 'Inicia a 0° de abducción con toalla bajo el brazo en fase dolorosa antes de progresar a 90°.',
isPrehab: true
}
],
prehab_tobillo: [
{
name: 'Elevación isométrica de talón a 1 pierna (3x30s) + Equilibrio unipodal',
sets: '3x30s/lado',
rest: '45 seg',
load: 'Peso Corp.',
cue: 'Fortalece tendón de Aquiles y peroneos de forma segura.',
isPrehab: true
}
],
prehab_lumbar: [
{
name: 'McGill Big 3 (Bird-Dog 5s, Plancha lateral, Curl-Up neutro) + Dead Bug lento',
sets: '3 series x 12/lado',
rest: '45 seg',
load: 'Peso Corp.',
cue: 'Protección lumbar neutra sin flexión balística ni hiperextensión.',
isPrehab: true
}
]
};
}
function getExerciseExecutionGuide(ex) {
const n = String(ex.name || '').toLowerCase();
const customCue = ex.cue || 'Mantén control técnico, alineación articular y respiración fluida durante toda la serie.';
if (n.includes('copenhagen')) {
return {
setup: 'Túmbate de lado apoyando el antebrazo bajo el hombro. Coloca la rodilla (palanca corta) o el tobillo (palanca larga) de la pierna superior sobre una banca/silla estable, dejando la pierna inferior libre por debajo.',
steps: 'Paso 1: Eleva la cadera formando una línea recta desde la cabeza hasta el tobillo superior. Paso 2: Junta la pierna inferior hacia la superior activando el aductor interno. Paso 3: Sostén el tiempo indicado o baja controlado sin desplomar la pelvis.',
tempo: 'Isométrico 15–25s por lado o excéntrico controlado 3s • Respira de forma continua sin bloquear el aire.',
avoid: 'Rotar la cadera hacia atrás, hundir el hombro de apoyo o ejecutarlo en días MD-1 / MD+1 de partido.'
};
}
if (n.includes('spanish squat') || n.includes('wall sit')) {
return {
setup: 'Apoya la espalda completamente plana contra la pared (o usa cincha detrás de rodillas). Adelanta los pies al ancho de caderas hasta lograr 60°–75° de flexión de rodilla con tibias verticales.',
steps: 'Paso 1: Desliza la espalda hasta el ángulo sin dolor o molestia ≤3/10. Paso 2: Empuja el suelo con toda la planta del pie (talón y metatarso) generando tensión constante en el tendón rotuliano. Paso 3: Sostén 45s y sube empujando con los talones.',
tempo: 'Isométrico continuo 40–45s al ~70% de esfuerzo • Inhalaciones nasales de 4s y exhalaciones lentas de 4s.',
avoid: 'Dejar que las rodillas se junten hacia adentro (valgo) o apoyar las manos sobre los muslos.'
};
}
if (n.includes('rathleff')) {
return {
setup: 'Coloca una toalla enrollada bajo los dedos de los pies (en suelo o escalón) para generar dorsiflexión de los dedos y tensar la fascia plantar mediante el mecanismo de molinete.',
steps: 'Paso 1: Eleva los talones lentamente hasta la máxima altura en punta de pie. Paso 2: Mantén 2 segundos arriba en contracción máxima. Paso 3: Desciende el talón de forma controlada hasta volver al apoyo inicial.',
tempo: 'Tempo dinámico lento 3-2-3 (3s subida • 2s pausa arriba • 3s bajada) • Tolerancia de dolor ≤3/10 (vuelta basal en 24h).',
avoid: 'Rebotar rápido en el fondo, volcar el tobillo hacia afuera o aumentar carga si el dolor matutino empeora.'
};
}
if (n.includes('sleeper') || n.includes('cross-body') || n.includes('gird')) {
return {
setup: 'Para Modified Sleeper: túmbate de lado con el hombro en plano escapular y rota el tronco 20°–30° hacia atrás. Para Modified Cross-Body: apoya la escápula contra la pared/suelo para estabilizarla.',
steps: 'Paso 1: Con la mano contraria, lleva suavemente el antebrazo hacia rotación interna (Sleeper) o cruza el brazo por delante del pecho (Cross-Body) hasta notar tensión posterior suave. Paso 2: Mantén el estiramiento estático sin rebotes.',
tempo: '3 series × 30s sostenidos por lado • Exhala profundo para relajar la cápsula posterior.',
avoid: 'Forzar el hombro en línea recta lateral (90° puro) provocando pellizco delantero en el espacio subacromial.'
};
}
if (n.includes('drop jump') || n.includes('depth jump') || n.includes('drop landing')) {
return {
setup: 'Sube a un cajón o banca de altura óptima individual (MRHT 20–50 cm). Colócate al borde con los pies al ancho de hombros y brazos listos para impulsar.',
steps: 'Paso 1: Da un paso al frente (sin saltar hacia arriba desde el cajón) y cae con ambos pies simultáneamente. Paso 2: En Drop/Depth Jump, preactiva tobillos antes de tocar el suelo y rebota verticalmente al instante; en Drop Landing, congela la recepción 2s.',
tempo: 'Contacto ultra rápido (<200–220 ms) en rebote; pausa completa de 150–180s entre series.',
avoid: 'Saltar desde cajones demasiado altos donde los talones golpean fuerte o aumenta el tiempo de contacto.'
};
}
if (n.includes('pogo') || n.includes('skater') || n.includes('reactivos de tobillo')) {
return {
setup: 'De pie, pies al ancho de caderas, rodillas casi extendidas (bloqueo suave), tronco erguido y puntas de los pies activadas hacia arriba (dorsiflexión).',
steps: 'Paso 1: Impúlsate únicamente mediante la flexión-extensión rápida de los tobillos (vertical en Pogo o lateral en Skater). Paso 2: Golpea el suelo con el metatarso como un resorte rígido y vuelve a despegar al instante.',
tempo: 'Tiempo de contacto <200 ms (bilateral) o <215 ms (unipodal) • Pausa de 120s entre series.',
avoid: 'Doblar en exceso las rodillas o caderas, o dejar caer los talones pesados contra el piso.'
};
}
if (n.includes('squat jump') || n.includes('cmj') || n.includes('broad jump') || n.includes('triple salto') || n.includes('batida') || n.includes('bloqueo') || n.includes('step-up') || n.includes('subidas explosivas')) {
return {
setup: 'Pies al ancho de hombros, peso repartido en el medio pie, abdomen firme y brazos preparados para el balanceo explosivo.',
steps: 'Paso 1: Carga cadera atrás y flexiona rodillas (en Squat Jump haz pausa de 2s abajo; en CMJ/Batida encadena el contramovimiento). Paso 2: Extiende explosivamente cadera, rodilla y tobillo lanzando los brazos arriba. Paso 3: Aterriza suave flexionando cadera y rodillas alineadas.',
tempo: 'Fase concéntrica a máxima velocidad intencional (100%); resetea postura 2–3s de pie entre saltos.',
avoid: 'Aterrizar con piernas rígidas, colapsar rodillas hacia adentro o acumular fatiga entre repeticiones.'
};
}
if (n.includes('tirón') || n.includes('mid-thigh') || n.includes('hang high') || n.includes('jump shrug') || n.includes('trap bar')) {
return {
setup: 'Sujeta la barra/mancuernas con agarre firme al ancho de hombros, espalda neutra, pecho alto y barra pegada a medio muslo (posición de potencia).',
steps: 'Paso 1: Realiza una ligera flexión de cadera y rodillas manteniendo el torso inclinado hacia adelante. Paso 2: Extiende de forma explosiva caderas, rodillas y tobillos encogiendo los hombros hacia las orejas (sin fase de recepción en muñecas). Paso 3: Amortigua el descenso controlado.',
tempo: 'Aceleración balística máxima en <0.4s • Descanso completo de 150–165s entre series.',
avoid: 'Tirar prematuramente con los brazos antes de extender la cadera o redondear la espalda baja.'
};
}
if (n.includes('sentadilla') || n.includes('búlgara') || n.includes('zancada') || n.includes('cossack')) {
return {
setup: 'Pies firmes al ancho de hombros (o pie trasero elevado en Búlgara), columna neutra, costillas cerradas y mirada al frente.',
steps: 'Paso 1: Inicia llevando la cadera ligeramente atrás y flexionando rodillas en línea con el segundo dedo del pie hasta 90° o paralelo. Paso 2: Mantén el tronco estable sin perder tensión abdominal. Paso 3: Empuja el suelo con toda la planta para subir explosivamente.',
tempo: 'Descenso controlado (2–3s, o 3-0-3 en HSR) y subida a máxima velocidad • Inhala al bajar, exhala al subir.',
avoid: 'Levantar los talones del suelo, meter las rodillas hacia adentro o redondear la pelvis al final de la bajada.'
};
}
if (n.includes('nordic') || n.includes('peso muerto') || n.includes('sliding leg') || n.includes('puente de glúteo') || n.includes('talones')) {
return {
setup: 'En Peso Muerto Rumano: bisagra de cadera con rodillas semibloqueadas y espalda recta. En Nordic: arrodillado con tobillos sujetos y cadera extendida en línea con el tronco.',
steps: 'Paso 1: Desplaza la cadera hacia atrás (PMR) o desciende el torso lentamente frenando con los isquiotibiales (Nordic). Paso 2: Al llegar al límite de tensión sin redondear espalda, contrae glúteos e isquiotibiales para volver a la vertical.',
tempo: 'Fase excéntrica lenta de 3–4s y retorno potente de 1s • Mantén el core bloqueado.',
avoid: 'Flexionar la columna lumbar para bajar más o doblar la cadera hacia atrás durante el Nordic.'
};
}
if (n.includes('contraste francés') || n.includes('complejo pap') || n.includes('pape')) {
return {
setup: 'Prepara previamente las 2–4 estaciones del complejo en línea para evitar pérdidas de tiempo entre estímulos.',
steps: 'Paso 1: Ejecuta el estímulo pesado o isométrico (80–85% 1RM o 5s máximo). Paso 2: Respeta la ventana de potenciación indicada. Paso 3: Ejecuta los saltos pliométricos, con carga ligera y asistidos al 100% de velocidad.',
tempo: 'Pausa intra-complejo según protocolo y descanso largo de 240s entre rondas completas.',
avoid: 'Realizar el complejo si tu fuerza base es inferior a 1.5× peso corporal o continuar si cae la altura de salto.'
};
}
if (n.includes('sprint') || n.includes('split-step') || n.includes('desplazamiento') || n.includes('cuadrado') || n.includes('reacción') || n.includes('transición')) {
return {
setup: 'Adopta postura atlética baja de voleibol: pies más anchos que caderas, talones ligeramente despegados, rodillas flexionadas y centro de gravedad bajo.',
steps: 'Paso 1: Realiza un Split-Step reactivo ante la señal visual externa. Paso 2: Empuja con el pie exterior sin cruzar los pies para acelerar 2–5 metros. Paso 3: Frena en 2 tiempos bajando la cadera antes de cambiar de dirección o recuperar.',
tempo: 'Esfuerzos alácticos máximos de 1.5–4.0s • Descanso estricto ≥75s (ratio trabajo:pausa ≥1:15).',
avoid: 'Elevar el centro de gravedad antes de arrancar, cruzar los pies en desplazamientos cortos o acortar los descansos.'
};
}
if (n.includes('balón medicinal') || n.includes('drop push') || n.includes('flexiones') || n.includes('látigo') || n.includes('landmine') || n.includes('push press') || n.includes('press militar') || n.includes('push-up plus')) {
return {
setup: 'Activa glúteos y abdomen en bloque rígido; orienta los codos a 30°–45° en plano escapular (sin abrirlos a 90°).',
steps: 'Paso 1: En empujes y lanzamientos overhead, inicia la aceleración desde la cadera y el tronco hacia el hombro y la mano. Paso 2: En Drop Push-Up bajo (3.8–7.6 cm), suelta manos, amortigua con codos semiflexionados y empuja explosivo sin dar palmada.',
tempo: 'Aceleración concéntrica al 100% de intención • Descanso de 105–120s para mantener potencia.',
avoid: 'Golpear palmas en el aire, hiperextender la zona lumbar al lanzar o dejar caer los hombros hacia adelante.'
};
}
if (n.includes('remo') || n.includes('dominadas') || n.includes('rotación externa') || n.includes('y-t-w') || n.includes('full can') || n.includes('wall slides') || n.includes('escapular')) {
return {
setup: 'Mantén el cuello largo (orejas lejos de los hombros), abdomen neutro contraído y escápulas estabilizadas contra la caja torácica.',
steps: 'Paso 1: Inicia cada repetición retrayendo y deprimiendo suavemente las escápulas (hacia atrás y abajo). Paso 2: Ejecuta la tracción o rotación externa en rango controlado (0° con toalla en fase dolorosa, o 90° en prevención avanzada). Paso 3: Regresa frenando en 3s.',
tempo: '1s subida • 1s pausa escapular • 3s descenso excéntrico controlado.',
avoid: 'Encoger el trapecio superior hacia las orejas o arquear la espalda baja al elevar los brazos.'
};
}
if (n.includes('pallof') || n.includes('dead bug') || n.includes('plancha') || n.includes('mcgill') || n.includes('bird-dog')) {
return {
setup: 'Coloca la pelvis en posición neutra (sin arquear ni aplastar en exceso la zona lumbar) y activa el cinturón abdominal 360°.',
steps: 'Paso 1: Extiende brazos o piernas lentamente (o presiona la banda al frente en Pallof Press) resistiendo cualquier giro o extensión del tronco. Paso 2: Mantén la tensión máxima sin mover la columna y regresa al centro.',
tempo: 'Control estricto 2–3s por fase o isometría RKC máxima de 5–10s • Exhala al extender.',
avoid: 'Dejar que las costillas se abran hacia arriba, balancear la cadera o realizar flexiones balísticas tipo V-Up.'
};
}
return {
setup: 'Adopta una postura atlética estable con pies firmes, columna neutra y escápulas activas antes de iniciar.',
steps: `Paso 1: Inicia el movimiento de forma controlada respetando el rango articular seguro. Paso 2: Aplica la intención de velocidad o control indicada. Paso 3: ${customCue}`,
tempo: `Ejecuta ${ex.sets || 'las series prescritas'} respetando el descanso de ${ex.rest || '60-120s'} entre series.`,
avoid: 'Perder la alineación articular de rodillas o columna por fatiga o exceso de carga.'
};
}