const shoulders = {

  lateralRaise: {
    id: "lateralRaise",

    name: "Elevaciones laterales",

    primaryMuscle: "Hombro lateral",

    secondaryMuscle: "Trapecio",

    equipment: "Mancuernas",

    machine: "Ninguna",

    grip: "Neutro",

    difficulty: "Principiante",

    image: "lateral-raise.png",

    explanation:
      "Levanta las mancuernas hacia los lados hasta la altura de los hombros manteniendo una ligera flexión en los codos. Baja lentamente.",

    mistakes: [
      "Usar demasiado peso",
      "Balancear el cuerpo",
      "Subir por encima de los hombros",
      "Encoger los trapecios"
    ],

    tips: [
      "Movimiento lento",
      "Controla la bajada",
      "Mantén el pecho arriba",
      "No uses impulso"
    ],

    alternatives: [
      "shoulderPress",
      "facePull"
    ]
  },



  shoulderPress: {
    id: "shoulderPress",

    name: "Press hombro máquina",

    primaryMuscle: "Hombro",

    secondaryMuscle: "Tríceps",

    equipment: "Máquina",

    machine: "Shoulder Press",

    grip: "Neutro",

    difficulty: "Principiante",

    image: "shoulder-press.png",

    explanation:
      "Empuja las asas hacia arriba sin bloquear completamente los codos y vuelve lentamente a la posición inicial.",

    mistakes: [
      "Arquear la espalda",
      "Bloquear los codos",
      "Bajar demasiado rápido"
    ],

    tips: [
      "Espalda apoyada",
      "Aprieta el hombro arriba",
      "Controla la bajada"
    ],

    alternatives: [
      "lateralRaise"
    ]
  },



  rearDeltMachine: {
    id: "rearDeltMachine",

    name: "Pájaros en máquina",

    primaryMuscle: "Hombro posterior",

    secondaryMuscle: "Trapecio",

    equipment: "Máquina",

    machine: "Reverse Pec Deck",

    grip: "Neutro",

    difficulty: "Intermedio",

    image: "rear-delt.png",

    explanation:
      "Empuja las asas hacia atrás manteniendo los brazos alineados con los hombros y junta los omóplatos al final.",

    mistakes: [
      "Mover el tronco",
      "Usar impulso",
      "No completar el recorrido"
    ],

    tips: [
      "Aprieta atrás",
      "Movimiento lento",
      "No encorves la espalda"
    ],

    alternatives: [
      "facePull"
    ]
  }

};

export default shoulders;