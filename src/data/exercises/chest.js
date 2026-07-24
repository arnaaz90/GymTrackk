const chest = {

  chestPress: {
    id: "chestPress",

    name: "Press pecho máquina",

    primaryMuscle: "Pecho",

    secondaryMuscle: "Tríceps",

    equipment: "Máquina",

    machine: "Chest Press",

    grip: "Neutro",

    difficulty: "Principiante",

    image: "chest-press.png",

    explanation:
      "Empuja las asas hacia delante hasta extender casi completamente los brazos. Después vuelve lentamente sin dejar que el peso golpee.",

    mistakes: [
      "Bloquear completamente los codos",
      "Levantar la espalda del respaldo",
      "Bajar demasiado rápido"
    ],

    tips: [
      "Mantén la espalda pegada",
      "Saca pecho",
      "Controla la bajada",
      "No uses impulso"
    ],

    alternatives: [
      "inclinePress",
      "pecDeck"
    ]
  },



  pecDeck: {
    id: "pecDeck",

    name: "Aperturas máquina",

    primaryMuscle: "Pecho",

    secondaryMuscle: "Hombro anterior",

    equipment: "Máquina",

    machine: "Pec Deck",

    grip: "Neutro",

    difficulty: "Principiante",

    image: "pec-deck.png",

    explanation:
      "Junta los brazos delante del pecho manteniendo una ligera flexión en los codos y vuelve lentamente.",

    mistakes: [
      "Abrir demasiado los brazos",
      "Mover el tronco",
      "Golpear los topes"
    ],

    tips: [
      "Movimiento lento",
      "Aprieta el pecho al cerrar",
      "No rebotes"
    ],

    alternatives: [
      "chestPress",
      "inclinePress"
    ]
  },



  inclinePress: {
    id: "inclinePress",

    name: "Press inclinado máquina",

    primaryMuscle: "Pecho superior",

    secondaryMuscle: "Tríceps",

    equipment: "Máquina",

    machine: "Incline Press",

    grip: "Neutro",

    difficulty: "Intermedio",

    image: "incline-press.png",

    explanation:
      "Empuja las asas hacia arriba y delante manteniendo el pecho elevado y la espalda apoyada.",

    mistakes: [
      "Separar la espalda",
      "Bloquear codos",
      "Usar demasiado peso"
    ],

    tips: [
      "Controla el recorrido",
      "Aprieta arriba",
      "Mantén el pecho fuera"
    ],

    alternatives: [
      "chestPress",
      "pecDeck"
    ]
  }

};

export default chest;