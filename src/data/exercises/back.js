
const back = {

  latPulldown: {
    id: "latPulldown",
    name: "Jalón al pecho",
    primaryMuscle: "Espalda",
    secondaryMuscle: "Bíceps",
    equipment: "Polea",
    difficulty: "Principiante",

    image: "lat-pulldown.png",

    explanation:
      "Baja la barra hacia la parte superior del pecho manteniendo el pecho arriba y los hombros abajo.",

    mistakes: [
      "Balancear el cuerpo",
      "Llevar la barra detrás del cuello",
      "No controlar la subida"
    ],

    tips: [
      "Saca pecho",
      "Aprieta la espalda al bajar",
      "Controla el movimiento"
    ],

    alternatives: [
      "seatedRow",
      "highRow",
      "pullOver"
    ]
  },

  seatedRow: {
    id: "seatedRow",
    name: "Remo sentado en máquina",
    primaryMuscle: "Espalda",
    secondaryMuscle: "Bíceps",
    equipment: "Máquina",
    difficulty: "Principiante",

    image: "seated-row.png",

    explanation:
      "Lleva los codos hacia atrás juntando los omóplatos sin mover el tronco.",

    mistakes: [
      "Curvar la espalda",
      "Mover todo el cuerpo",
      "No completar el recorrido"
    ],

    tips: [
      "Pecho arriba",
      "Aprieta la espalda",
      "Controla la vuelta"
    ],

    alternatives: [
      "latPulldown",
      "highRow"
    ]
  },

  highRow: {
    id: "highRow",
    name: "Remo alto máquina",
    primaryMuscle: "Espalda",
    secondaryMuscle: "Bíceps",
    equipment: "Máquina",
    difficulty: "Intermedio",

    image: "high-row.png",

    explanation:
      "Tira de las asas hacia el torso manteniendo el pecho abierto.",

    mistakes: [
      "Encoger hombros",
      "Usar impulso",
      "Recorrido incompleto"
    ],

    tips: [
      "Movimiento lento",
      "Aprieta la espalda",
      "No arquees la espalda"
    ],

    alternatives: [
      "seatedRow",
      "latPulldown"
    ]
  },

  pullOver: {
    id: "pullOver",
    name: "Pullover en polea",
    primaryMuscle: "Espalda",
    secondaryMuscle: "Dorsal",
    equipment: "Polea",
    difficulty: "Intermedio",

    image: "pullover.png",

    explanation:
      "Empuja la barra hacia abajo con los brazos casi estirados usando la espalda.",

    mistakes: [
      "Doblar demasiado los brazos",
      "Usar impulso",
      "Mover el tronco"
    ],

    tips: [
      "Brazos casi rectos",
      "Controla la subida",
      "Aprieta el dorsal"
    ],

    alternatives: [
      "latPulldown"
    ]
  }

};

export default back;

