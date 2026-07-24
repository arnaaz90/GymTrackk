const legs = {

  legPress: {
    id: "legPress",

    name: "Prensa de piernas",

    primaryMuscle: "Cuádriceps",

    secondaryMuscle: "Glúteos",

    equipment: "Máquina",

    machine: "Prensa 45°",

    grip: "Pies",

    difficulty: "Principiante",

    image: "leg-press.png",

    explanation:
      "Coloca los pies a la anchura de los hombros sobre la plataforma. Baja controladamente hasta formar aproximadamente 90° con las piernas y vuelve a empujar sin bloquear completamente las rodillas.",

    mistakes: [
      "Despegar la espalda del respaldo",
      "Bloquear las rodillas",
      "Bajar demasiado",
      "Usar demasiado peso"
    ],

    tips: [
      "Empuja con todo el pie",
      "Controla la bajada",
      "No bloquees las rodillas",
      "Mantén la espalda pegada"
    ],

    alternatives: [
      "smithSquat"
    ]
  },

  legExtension: {
    id: "legExtension",

    name: "Extensión cuádriceps",

    primaryMuscle: "Cuádriceps",

    secondaryMuscle: "Ninguno",

    equipment: "Máquina",

    machine: "Leg Extension",

    grip: "Piernas",

    difficulty: "Principiante",

    image: "leg-extension.png",

    explanation:
      "Extiende las piernas hasta casi bloquear las rodillas y baja lentamente controlando el peso.",

    mistakes: [
      "Dar golpes al subir",
      "Bajar muy rápido",
      "Usar demasiado peso"
    ],

    tips: [
      "Aprieta arriba",
      "Controla la bajada",
      "Movimiento completo"
    ],

    alternatives: [
      "smithSquat"
    ]
  },

  legCurl: {
    id: "legCurl",

    name: "Curl femoral",

    primaryMuscle: "Isquiotibiales",

    secondaryMuscle: "Gemelos",

    equipment: "Máquina",

    machine: "Leg Curl",

    grip: "Piernas",

    difficulty: "Principiante",

    image: "leg-curl.png",

    explanation:
      "Flexiona las piernas llevando los talones hacia los glúteos y vuelve lentamente.",

    mistakes: [
      "Levantar la cadera",
      "Usar impulso",
      "No controlar la bajada"
    ],

    tips: [
      "Aprieta atrás",
      "Movimiento lento",
      "No rebotes"
    ],

    alternatives: [
      "legExtension"
    ]
  },

  smithSquat: {
    id: "smithSquat",

    name: "Sentadilla Smith",

    primaryMuscle: "Cuádriceps",

    secondaryMuscle: "Glúteos",

    equipment: "Máquina",

    machine: "Smith",

    grip: "Barra",

    difficulty: "Intermedio",

    image: "smith-squat.png",

    explanation:
      "Baja flexionando las rodillas hasta que los muslos estén casi paralelos al suelo y vuelve arriba empujando con los pies.",

    mistakes: [
      "Levantar los talones",
      "Redondear la espalda",
      "Bajar demasiado rápido"
    ],

    tips: [
      "Mantén el pecho arriba",
      "Empuja con los talones",
      "Controla el recorrido"
    ],

    alternatives: [
      "legPress"
    ]
  },

  calfRaise: {
    id: "calfRaise",

    name: "Gemelos máquina",

    primaryMuscle: "Gemelos",

    secondaryMuscle: "Sóleo",

    equipment: "Máquina",

    machine: "Calf Raise",

    grip: "Pies",

    difficulty: "Principiante",

    image: "calf-raise.png",

    explanation:
      "Empuja con la punta de los pies elevando los talones al máximo y baja lentamente hasta notar el estiramiento.",

    mistakes: [
      "Hacer rebotes",
      "Recorrido corto",
      "Ir demasiado rápido"
    ],

    tips: [
      "Recorrido completo",
      "Aprieta arriba",
      "Controla la bajada"
    ],

    alternatives: []
  }

};

export default legs;