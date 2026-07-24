const back = {

  latPulldown: {
    id: "latPulldown",
    name: "Jalón al pecho",

    primaryMuscle: "Espalda",
    secondaryMuscle: "Bíceps",

    equipment: "Polea",
    machine: "Polea alta",
    grip: "Ancho",

    difficulty: "Principiante",

    image: "lat-pulldown.png",

    explanation:
      "Siéntate con las piernas sujetas bajo los apoyos. Agarra la barra con un agarre ancho y baja la barra hasta la parte superior del pecho llevando los codos hacia abajo. Después vuelve lentamente a la posición inicial.",

    mistakes: [
      "Balancear el cuerpo",
      "Llevar la barra detrás del cuello",
      "Encoger los hombros",
      "No controlar la subida"
    ],

    tips: [
      "Mantén el pecho arriba",
      "Aprieta la espalda al bajar",
      "Controla la subida",
      "No uses impulso"
    ],

    alternatives: [
      "seatedRow",
      "highRow",
      "pullOver"
    ]
  },

  seatedRow: {
    id: "seatedRow",
    name: "Remo sentado",

    primaryMuscle: "Espalda",
    secondaryMuscle: "Bíceps",

    equipment: "Máquina",
    machine: "Remo sentado",
    grip: "Neutro",

    difficulty: "Principiante",

    image: "seated-row.png",

    explanation:
      "Siéntate con la espalda recta. Tira de las asas hacia el abdomen llevando los codos hacia atrás mientras juntas los omóplatos. Regresa lentamente.",

    mistakes: [
      "Mover el tronco",
      "Curvar la espalda",
      "No juntar los omóplatos",
      "Usar impulso"
    ],

    tips: [
      "Pecho arriba",
      "Espalda recta",
      "Movimiento lento",
      "Aprieta la espalda al final"
    ],

    alternatives: [
      "latPulldown",
      "highRow"
    ]
  },

  highRow: {
    id: "highRow",
    name: "Remo alto",

    primaryMuscle: "Espalda",
    secondaryMuscle: "Bíceps",

    equipment: "Máquina",
    machine: "High Row",

    grip: "Neutro",

    difficulty: "Intermedio",

    image: "high-row.png",

    explanation:
      "Empuja el pecho contra el apoyo y tira de las asas hacia ti llevando los codos hacia atrás. Mantén siempre el control del movimiento.",

    mistakes: [
      "Encoger los hombros",
      "Separar el pecho del apoyo",
      "Mover todo el cuerpo"
    ],

    tips: [
      "Mantén el pecho apoyado",
      "Aprieta fuerte la espalda",
      "No uses impulso"
    ],

    alternatives: [
      "latPulldown",
      "seatedRow"
    ]
  },

  pullOver: {
    id: "pullOver",

    name: "Pullover",

    primaryMuscle: "Espalda",

    secondaryMuscle: "Dorsal",

    equipment: "Polea",

    machine: "Polea alta",

    grip: "Recto",

    difficulty: "Intermedio",

    image: "pullover.png",

    explanation:
      "Con los brazos casi estirados baja la barra desde la altura de la cabeza hasta los muslos usando únicamente la espalda.",

    mistakes: [
      "Doblar demasiado los brazos",
      "Mover el tronco",
      "Usar impulso"
    ],

    tips: [
      "Brazos casi rectos",
      "Movimiento controlado",
      "Aprieta el dorsal abajo"
    ],

    alternatives: [
      "latPulldown"
    ]
  },

  facePull: {
    id: "facePull",

    name: "Face Pull",

    primaryMuscle: "Hombro posterior",

    secondaryMuscle: "Trapecio",

    equipment: "Polea",

    machine: "Polea alta",

    grip: "Cuerda",

    difficulty: "Intermedio",

    image: "face-pull.png",

    explanation:
      "Tira de la cuerda hacia la cara separando las manos al final del recorrido mientras mantienes los codos altos.",

    mistakes: [
      "Bajar los codos",
      "Usar demasiado peso",
      "Mover la espalda"
    ],

    tips: [
      "Movimiento lento",
      "Aprieta atrás",
      "No balancees el cuerpo"
    ],

    alternatives: [
      "rearDeltMachine"
    ]
  }

};

export default back;