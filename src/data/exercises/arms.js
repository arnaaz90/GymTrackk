const arms = {

  bicepsCurl: {
    id: "bicepsCurl",

    name: "Curl bíceps",

    primaryMuscle: "Bíceps",

    secondaryMuscle: "Antebrazo",

    equipment: "Máquina",

    machine: "Curl de bíceps",

    grip: "Supino",

    difficulty: "Principiante",

    image: "biceps-curl.png",

    explanation:
      "Flexiona los codos llevando las empuñaduras hacia los hombros sin mover los codos hacia delante. Baja lentamente.",

    mistakes: [
      "Mover los codos",
      "Usar impulso",
      "Bajar demasiado rápido"
    ],

    tips: [
      "Aprieta el bíceps arriba",
      "Controla la bajada",
      "No balancees el cuerpo"
    ],

    alternatives: [
      "hammerCurl",
      "preacherCurl"
    ]
  },

  hammerCurl: {
    id: "hammerCurl",

    name: "Curl martillo",

    primaryMuscle: "Bíceps",

    secondaryMuscle: "Braquial",

    equipment: "Mancuernas",

    machine: "Ninguna",

    grip: "Neutro",

    difficulty: "Principiante",

    image: "hammer-curl.png",

    explanation:
      "Con las palmas mirándose entre sí, sube las mancuernas manteniendo los codos pegados al cuerpo.",

    mistakes: [
      "Balancear el cuerpo",
      "Separar los codos",
      "Usar demasiado peso"
    ],

    tips: [
      "Sube controlado",
      "Aprieta arriba",
      "Baja lentamente"
    ],

    alternatives: [
      "bicepsCurl",
      "preacherCurl"
    ]
  },

  preacherCurl: {
    id: "preacherCurl",

    name: "Curl predicador",

    primaryMuscle: "Bíceps",

    secondaryMuscle: "Antebrazo",

    equipment: "Máquina",

    machine: "Predicador",

    grip: "Supino",

    difficulty: "Intermedio",

    image: "preacher-curl.png",

    explanation:
      "Apoya completamente los brazos sobre el banco predicador y realiza el curl sin despegar los codos.",

    mistakes: [
      "Despegar los brazos",
      "Subir con impulso",
      "No extender completamente"
    ],

    tips: [
      "Movimiento completo",
      "No levantes los hombros",
      "Aprieta fuerte arriba"
    ],

    alternatives: [
      "bicepsCurl",
      "hammerCurl"
    ]
  },

  ropePushdown: {
    id: "ropePushdown",

    name: "Polea cuerda",

    primaryMuscle: "Tríceps",

    secondaryMuscle: "Antebrazo",

    equipment: "Polea",

    machine: "Polea alta",

    grip: "Cuerda",

    difficulty: "Principiante",

    image: "rope-pushdown.png",

    explanation:
      "Empuja la cuerda hacia abajo extendiendo completamente los brazos y separando ligeramente las puntas al final.",

    mistakes: [
      "Mover los codos",
      "Inclinar demasiado el cuerpo",
      "No extender completamente"
    ],

    tips: [
      "Codos pegados",
      "Controla la subida",
      "Aprieta el tríceps abajo"
    ],

    alternatives: [
      "straightBarPushdown"
    ]
  },

  straightBarPushdown: {
    id: "straightBarPushdown",

    name: "Extensión tríceps",

    primaryMuscle: "Tríceps",

    secondaryMuscle: "Antebrazo",

    equipment: "Polea",

    machine: "Polea alta",

    grip: "Recto",

    difficulty: "Principiante",

    image: "pushdown.png",

    explanation:
      "Empuja la barra hacia abajo extendiendo completamente los brazos sin mover los codos.",

    mistakes: [
      "Abrir los codos",
      "Usar impulso",
      "Subir demasiado rápido"
    ],

    tips: [
      "Movimiento lento",
      "Codos pegados",
      "Aprieta abajo"
    ],

    alternatives: [
      "ropePushdown"
    ]
  }

};

export default arms;