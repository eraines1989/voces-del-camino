function pair(es, en) {
    return { es, en };
}

function gatherQuest(config) {
    return {
        id: config.id,
        level: config.level,
        zone: config.zone,
        grammar: config.grammar,
        vocabulary: config.vocabulary,
        npc: config.npc,
        icon: config.icon,
        color: config.color,
        pos: config.pos,
        voiceGender: config.voiceGender,
        objective: pair(config.objectiveEs, config.objectiveEn),
        greeting: pair(config.greetingEs, config.greetingEn),
        requiredDiscovery: config.discovery,
        requiredDiscoveryHint: config.discoveryHint,
        accept: config.accept,
        requirements: config.requirements,
        responseMode: config.responseMode || 'type',
        activity: config.activity,
        success: pair(config.successEs, config.successEn),
        hints: config.hints.map(([es, en]) => pair(es, en))
    };
}

export const STORY_ESCALATION_QUESTS = [
    gatherQuest({
        id: 'campaign_valle_map', level: 15, zone: 'Valle · Casa de Palabras', grammar: 'Pretérito + describir mapas', vocabulary: ['fragmento', 'mapa', 'desvío'],
        npc: 'Cartógrafo Luis', icon: '🗺️', color: '#668b78', pos: [26, 0, -118], voiceGender: 'male', discovery: 'valle-map-fragment',
        objectiveEs: 'Recupera el fragmento del mapa en la Casa de Palabras para encontrar el refugio de las familias.',
        objectiveEn: 'Recover the map fragment in the House of Words to locate the families’ shelter.',
        greetingEs: 'La niebla ya cubre los tejados del Valle. Mi mapa de evacuación se rompió; busca el fragmento entre los estantes de la Casa de Palabras. Sin él no sabremos qué calle sigue a salvo.',
        greetingEn: 'Fog is already covering the Valley rooftops. My evacuation map tore apart; find its fragment among the shelves in the House of Words. Without it, we will not know which street is still safe.',
        discoveryHint: 'Busca el fragmento de mapa dentro de la Casa de Palabras y vuelve con Luis.',
        accept: ['fragmento', 'mapa', 'refugio'], requirements: { all: ['encontre el fragmento del mapa', 'casa de palabras'], minimumWords: 8 },
        activity: {
            type: 'select', title: 'Marca el refugio', prompt: '¿Qué lugar ofrece un camino cubierto y seguro para las familias?',
            choices: [{ value: 'library', label: '📚 La Casa de Palabras' }, { value: 'river', label: '🌊 La orilla del río' }, { value: 'tower', label: '🗼 La torre abierta' }],
            answer: 'library', retryText: 'Elige el edificio con paredes y estantes, lejos de la orilla.', completedText: 'Refugio marcado. Ahora explica dónde encontraste el fragmento.'
        },
        successEs: '¡El refugio está marcado! La tormenta de tinta ya cubre el puente. Celia necesita una mecha para encender los faroles de evacuación.',
        successEn: 'The shelter is marked! The ink storm now hangs over the bridge. Celia needs a wick to light the evacuation lanterns.',
        hints: [['Di qué objeto encontraste.', 'Say which object you found.'], ['Nombra la Casa de Palabras.', 'Name the House of Words.'], ['Modelo: «Encontré el fragmento del mapa en la Casa de Palabras».', 'Model: “I found the map fragment in the House of Words.”']]
    }),
    gatherQuest({
        id: 'campaign_lantern', level: 16, zone: 'Valle · botica', grammar: 'Llevar + objeto · propósito', vocabulary: ['mecha', 'farol', 'evacuar'],
        npc: 'Farolera Celia', icon: '🏮', color: '#bc8651', pos: [48, 0, -137], voiceGender: 'female', discovery: 'valle-lantern-wick',
        objectiveEs: 'Recoge la mecha de la botica y explica cómo ayudará a evacuar el Valle.',
        objectiveEn: 'Collect the wick from the apothecary and explain how it will help evacuate the Valley.',
        greetingEs: 'La niebla está tragándose las señales. Mi farol de evacuación se apagó; la mecha de repuesto está en la botica del Valle. Tráela para que las familias encuentren el refugio de Luis.',
        greetingEn: 'The fog is swallowing the signs. My evacuation lantern went out; its spare wick is in the Valley apothecary. Bring it so families can find Luis’s shelter.',
        discoveryHint: 'Entra en la botica del Valle y recoge la mecha junto a los frascos.',
        accept: ['mecha', 'farol', 'llevo'], requirements: { all: ['llevo la mecha', 'iluminar', 'familias'], minimumWords: 8 }, responseMode: 'speak',
        activity: {
            type: 'sequence', title: 'Enciende el farol', prompt: 'Ordena los pasos para guiar a las familias sin acercarlas a la nube.',
            choices: [{ value: 'fit-wick', label: '🕯️ Colocar la mecha' }, { value: 'light-lantern', label: '🏮 Encender el farol' }, { value: 'mark-shelter', label: '🏠 Señalar el refugio' }, { value: 'walk-into-fog', label: '🌫️ Entrar en la niebla' }],
            sequence: ['fit-wick', 'light-lantern', 'mark-shelter'], retryText: 'Primero prepara la mecha, luego enciende y por último indica el refugio.', completedText: '¡La ruta ya tiene luz! Di para qué llevarás la mecha.'
        },
        successEs: 'Los faroles ya guían a los vecinos. Teo oyó una campana rota cerca de la torre: su badajo puede advertir al otro pueblo.',
        successEn: 'The lanterns now guide the neighbors. Teo heard a broken bell near the tower; its clapper can warn the other village.',
        hints: [['Nombra la mecha y quién necesita ayuda.', 'Name the wick and who needs help.'], ['Di qué hará el farol: iluminar la ruta.', 'Say what the lantern will do: light the route.'], ['Modelo: «Llevo la mecha para iluminar la ruta de las familias».', 'Model: “I am bringing the wick to light the families’ route.”']]
    }),
    gatherQuest({
        id: 'campaign_clapper', level: 17, zone: 'Valle · torre de la campana', grammar: 'Futuro · causa y consecuencia', vocabulary: ['badajo', 'bronce', 'campana'],
        npc: 'Aprendiz Teo', icon: '🔔', color: '#9c7948', pos: [10, 0, -124], voiceGender: 'male', discovery: 'valle-bell-clapper',
        objectiveEs: 'Encuentra el badajo de bronce y prepara una señal sonora para el Valle.',
        objectiveEn: 'Find the bronze clapper and prepare an audible signal for the Valley.',
        greetingEs: '¡La campana dejó de sonar justo cuando la nube cruzó el puente! El badajo cayó junto a la torre. Recógelo y ayúdame a avisar a quienes todavía están en sus casas.',
        greetingEn: 'The bell stopped ringing just as the cloud crossed the bridge! Its clapper fell beside the tower. Pick it up and help me warn anyone still at home.',
        discoveryHint: 'Busca el badajo metálico al pie de la torre de la campana.',
        accept: ['badajo', 'campana', 'bronce'], requirements: { all: ['badajo de bronce', 'sonara', 'valle'], minimumWords: 8 },
        activity: {
            type: 'sequence', title: 'Prepara la señal', prompt: 'Ordena cómo avisar al pueblo antes de que la tinta llegue a las casas.',
            choices: [{ value: 'attach', label: '🔔 Colocar el badajo' }, { value: 'ring', label: '✨ Hacer sonar la campana' }, { value: 'warn', label: '📣 Avisar a las familias' }, { value: 'wait', label: '⏳ Esperar a la nube' }],
            sequence: ['attach', 'ring', 'warn'], retryText: 'Primero repara la campana, hazla sonar y avisa a la gente.', completedText: 'La señal está lista. Explica qué ocurrirá cuando suene.'
        },
        successEs: '¡La campana ya puede sonar! Eva prepara un remedio contra la tinta; necesita una hierba luminosa de las casas del Valle.',
        successEn: 'The bell can ring again! Eva is making a remedy against the ink and needs a luminous herb from the Valley homes.',
        hints: [['Di de qué metal está hecho.', 'Say what metal it is made from.'], ['Nombra la campana del Valle.', 'Name the Valley bell.'], ['Modelo: «El badajo de bronce hará sonar la campana del Valle».', 'Model: “The bronze clapper will ring the Valley bell.”']]
    }),
    gatherQuest({
        id: 'campaign_herbs', level: 18, zone: 'Valle · jardín de las casas', grammar: 'Presente · expresar una necesidad', vocabulary: ['hierbas', 'proteger', 'familias'],
        npc: 'Curandera Eva', icon: '🌿', color: '#73945d', pos: [37, 0, -124], voiceGender: 'female', discovery: 'valle-glow-herb',
        objectiveEs: 'Busca la hierba luminosa y describe cómo protegerá a las familias de la tinta.',
        objectiveEn: 'Find the luminous herb and describe how it will protect families from the ink.',
        greetingEs: 'La tinta está dejando marcas en las puertas. Una hierba luminosa puede proteger la piel y señalar los refugios; hay una muestra junto a las casas del Valle. Tráemela antes de que la nube baje.',
        greetingEn: 'The ink is leaving marks on the doors. A luminous herb can protect skin and mark the shelters; a sample is beside the Valley homes. Bring it before the cloud descends.',
        discoveryHint: 'Busca la hierba brillante al lado de las casas del Valle.',
        accept: ['hierbas', 'protegen', 'familias', 'tinta'], requirements: { all: ['hierbas', 'protegen a las familias', 'tinta'], minimumWords: 8 },
        activity: {
            type: 'select', title: 'Elige una protección', prompt: '¿Qué muestra Eva debe añadir a su ungüento para que brille en la niebla?',
            choices: [{ value: 'glow-herb', label: '🌿 Hierba luminosa' }, { value: 'river-mud', label: '🪨 Barro del río' }, { value: 'ink-drop', label: '🖋️ Una gota de tinta' }],
            answer: 'glow-herb', retryText: 'Busca una planta que dé luz y no atraiga más tinta.', completedText: 'Ungüento preparado. Describe a quién protegerá.'
        },
        successEs: 'La protección está lista. Dani necesita un banderín para guiar a los niños por el camino que no está cubierto de tinta.',
        successEn: 'The protection is ready. Dani needs a pennant to guide children along the trail not covered by ink.',
        hints: [['Nombra la hierba que has traído.', 'Name the herb you brought.'], ['Explica a quién protege.', 'Explain whom it protects.'], ['Modelo: «Las hierbas protegen a las familias cuando llega la tinta».', 'Model: “The herbs protect families when the ink arrives.”']]
    }),
    gatherQuest({
        id: 'campaign_pennant', level: 19, zone: 'Valle · puerta norte', grammar: 'Por/para · indicar una finalidad', vocabulary: ['banderín', 'rojo', 'paso seguro'],
        npc: 'Mensajero Dani', icon: '🚩', color: '#bf6f4c', pos: [0, 0, -113], voiceGender: 'male', discovery: 'valle-rescue-pennant',
        objectiveEs: 'Recoge el banderín rojo y marca el paso seguro hacia el puente.',
        objectiveEn: 'Collect the red pennant and mark the safe passage to the bridge.',
        greetingEs: 'Los niños no ven los faroles entre la niebla. Dejé un banderín rojo junto a la puerta norte del Valle; recógelo y describe cómo lo usaremos para que nadie se pierda.',
        greetingEn: 'The children cannot see the lanterns through the fog. I left a red pennant by the Valley’s north gate; collect it and describe how we will use it so no one gets lost.',
        discoveryHint: 'Busca el banderín rojo junto a la puerta norte, en el camino al puente.',
        accept: ['banderín', 'banderin', 'rojo', 'paso seguro'], requirements: { all: ['banderin rojo', 'para senalar', 'paso seguro'], minimumWords: 8 }, responseMode: 'speak',
        activity: {
            type: 'sequence', title: 'Guía a los niños', prompt: 'Ordena el plan para que todos sigan una ruta visible.',
            choices: [{ value: 'hang', label: '🚩 Colgar el banderín' }, { value: 'point', label: '🧭 Señalar el paso seguro' }, { value: 'gather', label: '👧 Reunir a los niños' }, { value: 'scatter', label: '🏃 Separar al grupo' }],
            sequence: ['gather', 'hang', 'point'], retryText: 'Primero reúne al grupo, coloca una señal y señala el paso seguro.', completedText: '¡Ya ven la señal! Explica para qué colocarás el banderín.'
        },
        successEs: 'El grupo está listo para salir. La tormenta ya cubre el puente: Vera necesita una bisagra para asegurar la pasarela.',
        successEn: 'The group is ready to leave. The storm now covers the bridge; Vera needs a hinge to secure the walkway.',
        hints: [['Nombra el color del banderín.', 'Name the pennant’s color.'], ['Di qué lugar ayudará a señalar.', 'Say which place it will mark.'], ['Modelo: «Colgamos el banderín rojo para señalar el paso seguro».', 'Model: “We hang the red pennant to mark the safe passage.”']]
    }),
    gatherQuest({
        id: 'campaign_bridge_hinge', level: 20, zone: 'Puente · extremo del Valle', grammar: 'Pretérito · explicar una reparación', vocabulary: ['bisagra', 'hierro', 'reparar'],
        npc: 'Guardiana Vera', icon: '🛠️', color: '#688b84', pos: [-6, 0, -88], voiceGender: 'female', discovery: 'route-bridge-hinge',
        objectiveEs: 'Recoge la bisagra de hierro y ayuda a asegurar el puente antes de cruzarlo.',
        objectiveEn: 'Collect the iron hinge and help secure the bridge before crossing.',
        greetingEs: '¡El puente cruje con cada golpe de la tormenta! Una bisagra de hierro se soltó en la orilla del Valle. Encuéntrala y dime cómo la usaremos para mantener abierta la ruta.',
        greetingEn: 'The bridge creaks with every blast of the storm! An iron hinge came loose on the Valley bank. Find it and tell me how we will use it to keep the route open.',
        discoveryHint: 'Busca la bisagra de hierro junto a la orilla, cerca del puente.',
        accept: ['bisagra', 'hierro', 'reparar', 'puente'], requirements: { all: ['encontre la bisagra de hierro', 'reparar el puente'], minimumWords: 8 },
        activity: {
            type: 'select', title: 'Asegura el puente', prompt: '¿Qué pieza mantiene firme una puerta o una pasarela móvil?',
            choices: [{ value: 'hinge', label: '🛠️ Una bisagra de hierro' }, { value: 'ribbon', label: '🎗️ Una cinta' }, { value: 'flower', label: '🌼 Una flor' }],
            answer: 'hinge', retryText: 'Elige la pieza metálica que permite unir y mover dos partes.', completedText: 'La pasarela está firme. Cuenta qué encontraste y qué repararás.'
        },
        successEs: 'La pasarela aguanta. Kai dejó una cinta azul en el sendero para mostrar el camino que la nube todavía no ha cubierto.',
        successEn: 'The walkway is holding. Kai left a blue ribbon on the trail to mark the path the cloud has not covered yet.',
        hints: [['Menciona el objeto y el metal.', 'Name the object and the metal.'], ['Explica qué estructura reparará.', 'Explain which structure it will repair.'], ['Modelo: «Encontré la bisagra de hierro para reparar el puente».', 'Model: “I found the iron hinge to repair the bridge.”']]
    }),
    gatherQuest({
        id: 'campaign_route_ribbon', level: 21, zone: 'Sendero · curva del mirador', grammar: 'Imperativo afirmativo · dar indicaciones', vocabulary: ['cinta', 'azul', 'mirador'],
        npc: 'Explorador Kai', icon: '🎗️', color: '#557d9b', pos: [10, 0, -77], voiceGender: 'male', discovery: 'route-blue-ribbon',
        objectiveEs: 'Encuentra la cinta azul y describe cómo marcará la ruta hacia el mirador.',
        objectiveEn: 'Find the blue ribbon and describe how it will mark the route to the lookout.',
        greetingEs: 'La niebla borra los postes de señal. Escondí una cinta azul en la curva del sendero; tráela para que podamos marcar la salida del puente y el camino al mirador.',
        greetingEn: 'The fog is erasing the trail posts. I hid a blue ribbon on the bend; bring it so we can mark the way from the bridge to the lookout.',
        discoveryHint: 'Busca la cinta azul en la curva del sendero, junto a los árboles.',
        accept: ['cinta azul', 'puente', 'mirador', 'marca'], requirements: { all: ['cinta azul', 'desde el puente', 'al mirador'], minimumWords: 8 },
        activity: {
            type: 'sequence', title: 'Marca el sendero', prompt: 'Ordena los puntos desde el puente hasta el lugar seguro.',
            choices: [{ value: 'bridge', label: '🌉 Puente' }, { value: 'bend', label: '🌲 Curva del sendero' }, { value: 'lookout', label: '🔭 Mirador' }, { value: 'river', label: '🌊 Río' }],
            sequence: ['bridge', 'bend', 'lookout'], retryText: 'Sigue la ruta real desde el puente, por la curva, hasta el mirador.', completedText: '¡La ruta está marcada! Explica cómo usarás la cinta.'
        },
        successEs: 'El camino vuelve a distinguirse. Gil tiene resina protectora para que la tinta no vuelva a borrar las señales.',
        successEn: 'The trail is visible again. Gil has protective resin so the ink cannot erase the signs again.',
        hints: [['Nombra el color de la cinta.', 'Name the ribbon’s color.'], ['Da el punto inicial y el destino.', 'Give the starting point and destination.'], ['Modelo: «Sigue la cinta azul desde el puente hasta el mirador».', 'Model: “Follow the blue ribbon from the bridge to the lookout.”']]
    }),
    gatherQuest({
        id: 'campaign_resin', level: 22, zone: 'Sendero · linde del bosque', grammar: 'Para que + subjuntivo · expresar protección', vocabulary: ['resina', 'señales', 'proteger'],
        npc: 'Resinero Gil', icon: '🧴', color: '#93754f', pos: [-17, 0, -76], voiceGender: 'male', discovery: 'route-amber-resin',
        objectiveEs: 'Recoge la resina ámbar y explica cómo protegerá las señales del camino.',
        objectiveEn: 'Collect the amber resin and explain how it will protect the trail signs.',
        greetingEs: 'Las palabras reaparecen un instante y la tinta vuelve a tragárselas. Necesito la resina ámbar que dejé junto al bosque para sellar las señales y proteger las rutas.',
        greetingEn: 'The words reappear for a moment, then the ink swallows them again. I need the amber resin I left by the forest to seal the signs and protect the routes.',
        discoveryHint: 'Busca el frasco de resina ámbar en el borde del bosque, fuera del sendero.',
        accept: ['resina', 'proteger', 'señales', 'tinta'], requirements: { all: ['resina', 'protege las senales', 'tinta'], minimumWords: 9 }, responseMode: 'speak',
        activity: {
            type: 'select', title: 'Sella las señales', prompt: '¿Qué material forma una capa resistente sobre la madera?',
            choices: [{ value: 'resin', label: '🧴 Resina ámbar' }, { value: 'water', label: '💧 Agua del río' }, { value: 'ink', label: '🖋️ Más tinta' }],
            answer: 'resin', retryText: 'Elige una sustancia pegajosa que proteja la madera.', completedText: 'La capa protectora está lista. Explica qué evitará.'
        },
        successEs: 'Las señales quedan protegidas. Luz encontró una tabla suelta: debemos reforzar el puente antes de que la niebla lo alcance.',
        successEn: 'The signs are protected. Luz found a loose plank: we must reinforce the bridge before the fog reaches it.',
        hints: [['Nombra el material que encontraste.', 'Name the material you found.'], ['Menciona las señales y la tinta.', 'Mention the signs and the ink.'], ['Modelo: «La resina protege las señales para que la tinta no las borre».', 'Model: “The resin protects the signs so the ink cannot erase them.”']]
    }),
    gatherQuest({
        id: 'campaign_bridge_plank', level: 23, zone: 'Puente · pasarela central', grammar: 'Antes de que + subjuntivo · ordenar acciones', vocabulary: ['tabla', 'reforzar', 'agua'],
        npc: 'Carpintera Luz', icon: '🪵', color: '#9b704b', pos: [9, 0, -99], voiceGender: 'female', discovery: 'route-repair-plank',
        objectiveEs: 'Busca la tabla de repuesto y di cómo reforzaremos la pasarela antes de que suba el río.',
        objectiveEn: 'Find the spare plank and say how we will reinforce the walkway before the river rises.',
        greetingEs: 'Una tabla se soltó cuando la nube golpeó el puente. Dejé una de repuesto al este de la pasarela. Recógela: cada minuto la corriente de tinta sube más.',
        greetingEn: 'A plank came loose when the cloud struck the bridge. I left a spare on the east side of the walkway. Collect it: the ink current is rising by the minute.',
        discoveryHint: 'Busca la tabla de repuesto en la orilla este del puente.',
        accept: ['tabla', 'puente', 'agua', 'reforzar'], requirements: { all: ['tabla', 'puente', 'antes de que', 'agua'], minimumWords: 10 },
        activity: {
            type: 'sequence', title: 'Repara la pasarela', prompt: 'Ordena el trabajo para que nadie cruce sobre una tabla floja.',
            choices: [{ value: 'block-crossing', label: '🚧 Cerrar el paso un momento' }, { value: 'fit-plank', label: '🪵 Colocar la tabla' }, { value: 'secure', label: '🔨 Asegurar los clavos' }, { value: 'reopen', label: '✅ Abrir la ruta' }],
            sequence: ['block-crossing', 'fit-plank', 'secure', 'reopen'], retryText: 'Primero protege a los viajeros, luego coloca y asegura la tabla, y al final abre el paso.', completedText: 'La pasarela está lista. Cuenta qué haremos antes de que suba el agua.'
        },
        successEs: 'El puente vuelve a ser seguro. Sol escuchó una campana de aviso entre los árboles: puede advertirnos cuando la niebla avance.',
        successEn: 'The bridge is safe again. Sol heard a warning bell among the trees; it can alert us when the fog moves forward.',
        hints: [['Nombra la pieza de madera.', 'Name the wooden piece.'], ['Menciona el puente y el agua.', 'Mention the bridge and the water.'], ['Modelo: «Colocamos la tabla en el puente antes de que suba el agua».', 'Model: “We place the plank on the bridge before the water rises.”']]
    }),
    gatherQuest({
        id: 'campaign_warning_bell', level: 24, zone: 'Sendero · bosque central', grammar: 'Cuando + presente · hablar de señales', vocabulary: ['campana', 'niebla', 'camino'],
        npc: 'Vigía Sol', icon: '🔔', color: '#8a764c', pos: [-8, 0, -59], voiceGender: 'female', discovery: 'route-warning-bell',
        objectiveEs: 'Recoge la campana de aviso y describe cuándo debe sonar para proteger a los viajeros.',
        objectiveEn: 'Collect the warning bell and describe when it should ring to protect travelers.',
        greetingEs: 'La sombra de la tormenta ya cubre el otro lado del puente. Una campana pequeña quedó entre los árboles; tráela para que los viajeros sepan cuándo refugiarse.',
        greetingEn: 'The storm’s shadow now covers the other side of the bridge. A small bell is among the trees; bring it so travelers know when to take shelter.',
        discoveryHint: 'Busca la campana pequeña en el bosque, junto al camino.',
        accept: ['campana', 'niebla', 'camino', 'suena'], requirements: { all: ['campana de aviso', 'niebla', 'camino'], minimumWords: 9 },
        activity: {
            type: 'select', title: 'Elige la señal de alarma', prompt: '¿Cuándo conviene tocar la campana para que los viajeros alcancen el refugio?',
            choices: [{ value: 'fog', label: '🌫️ Cuando la niebla cubra el camino' }, { value: 'festival', label: '🎉 Cuando empiece el festival' }, { value: 'sunny', label: '☀️ Cuando salga el sol' }],
            answer: 'fog', retryText: 'Piensa en la señal que anuncia peligro y reduce la visibilidad.', completedText: 'La alarma tiene sentido. Describe cuándo sonará.'
        },
        successEs: 'La señal ya está lista. Las nubes de tinta avanzan hacia Plaza; Mila necesita una cuerda larga para la campana del pueblo.',
        successEn: 'The warning is ready. Ink clouds are advancing toward Plaza; Mila needs a long rope for the town bell.',
        hints: [['Nombra qué se escucha.', 'Name what people hear.'], ['Di qué fenómeno tapa el camino.', 'Say what covers the path.'], ['Modelo: «La campana de aviso suena cuando la niebla llega al camino».', 'Model: “The warning bell rings when the fog reaches the path.”']]
    }),
    gatherQuest({
        id: 'campaign_bell_rope', level: 25, zone: 'Plaza · calle de la posada', grammar: 'Llevar desde/hasta · indicar recorrido', vocabulary: ['cuerda', 'plaza', 'campana'],
        npc: 'Campanera Mila', icon: '🪢', color: '#9e654d', pos: [14, 0, 12], voiceGender: 'female', discovery: 'plaza-bell-rope',
        objectiveEs: 'Recoge la cuerda de campana y explica cómo la llevaremos hasta el punto de reunión.',
        objectiveEn: 'Collect the bell rope and explain how we will carry it to the rally point.',
        greetingEs: 'Las familias han vuelto a Plaza, pero la campana de reunión no tiene cuerda. Dejé una en la calle de la posada. Tráela; una enorme nube de tinta ya se distingue sobre la puerta norte.',
        greetingEn: 'Families have returned to Plaza, but the rally bell has no rope. I left one on the inn street. Bring it; an enormous ink cloud now looms over the north gate.',
        discoveryHint: 'Busca la cuerda enrollada en la calle entre la plaza y la posada.',
        accept: ['cuerda', 'plaza', 'campana', 'llevo'], requirements: { all: ['cuerda', 'desde la plaza', 'reforzar la campana'], minimumWords: 9 },
        activity: {
            type: 'sequence', title: 'Instala la cuerda', prompt: 'Ordena el plan para que toda la plaza pueda oír la señal.',
            choices: [{ value: 'collect', label: '🪢 Recoger la cuerda' }, { value: 'attach', label: '🔔 Atarla a la campana' }, { value: 'test', label: '🎵 Probar la señal' }, { value: 'hide', label: '📦 Guardarla sin usar' }],
            sequence: ['collect', 'attach', 'test'], retryText: 'Recoge la cuerda, conéctala a la campana y prueba que funcione.', completedText: 'La campana puede convocar a todos. Explica de dónde llevarás la cuerda.'
        },
        successEs: 'La campana de Plaza ya está lista. Abel perdió la placa del letrero norte: sin el nombre, las familias no reconocerán su hogar.',
        successEn: 'Plaza’s bell is ready. Abel lost the north sign’s nameplate; without the name, families will not recognize their home.',
        hints: [['Nombra el objeto que llevas.', 'Name the object you are carrying.'], ['Menciona el punto de partida y la campana.', 'Mention the starting point and the bell.'], ['Modelo: «Llevo la cuerda desde la plaza para reforzar la campana».', 'Model: “I am bringing the rope from the plaza to reinforce the bell.”']]
    }),
    gatherQuest({
        id: 'campaign_nameplate', level: 26, zone: 'Plaza · sastrería y letrero norte', grammar: 'Volver a + infinitivo · restaurar nombres', vocabulary: ['placa', 'nombre', 'puerta'],
        npc: 'Rotulista Abel', icon: '🪧', color: '#ad7849', pos: [27, 0, 30], voiceGender: 'male', discovery: 'plaza-north-nameplate',
        objectiveEs: 'Encuentra la placa con el nombre del pueblo y restáurala en la entrada norte.',
        objectiveEn: 'Find the village nameplate and restore it at the north entrance.',
        greetingEs: 'La tormenta de tinta borró el letrero de entrada de Plaza. Mi placa de repuesto está en la sastrería; recógela para que las familias vuelvan a reconocer su pueblo.',
        greetingEn: 'The ink storm erased Plaza’s entrance sign. My spare nameplate is in the tailor shop; collect it so families recognize their town again.',
        discoveryHint: 'Busca la placa de madera en el interior de la sastrería, al este de Plaza.',
        accept: ['placa', 'nombre', 'puerta', 'pueblo'], requirements: { all: ['placa nueva', 'nombre', 'puerta'], minimumWords: 9 },
        activity: {
            type: 'select', title: 'Restaura el letrero', prompt: '¿Qué pieza devuelve el nombre del pueblo a la entrada?',
            choices: [{ value: 'nameplate', label: '🪧 Una placa nueva con el nombre' }, { value: 'blank-board', label: '🪵 Una tabla sin letras' }, { value: 'paint-pot', label: '🎨 Un bote cerrado' }],
            answer: 'nameplate', retryText: 'Elige la pieza que lleva escrito el nombre del pueblo.', completedText: '¡La entrada vuelve a identificarse! Di qué restauraste.'
        },
        successEs: 'El nombre vuelve a la puerta. Nora conserva un filtro que limpia la tinta sin dañar las letras; encuéntralo en la botica.',
        successEn: 'The name is back on the gate. Nora has a filter that cleans ink without damaging letters; find it in the apothecary.',
        hints: [['Di qué pieza encontraste.', 'Say which piece you found.'], ['Nombra el nombre y la puerta.', 'Mention the name and the gate.'], ['Modelo: «La placa nueva devuelve el nombre a la puerta del pueblo».', 'Model: “The new nameplate returns the town’s name to the gate.”']]
    }),
    gatherQuest({
        id: 'campaign_ink_filter', level: 27, zone: 'Plaza · botica', grammar: 'Para + infinitivo · proteger la escritura', vocabulary: ['filtro', 'tinta', 'letras'],
        npc: 'Tintera Nora', icon: '🧪', color: '#708899', pos: [-29, 0, 36], voiceGender: 'female', discovery: 'plaza-ink-filter',
        objectiveEs: 'Recoge el filtro de tinta y explica cómo ayudará a salvar las letras de Plaza.',
        objectiveEn: 'Collect the ink filter and explain how it will help save Plaza’s writing.',
        greetingEs: 'La nube está manchando cada letrero de la plaza. Mi filtro de tinta quedó en la botica; tráelo para que limpiemos las palabras antes de que desaparezcan.',
        greetingEn: 'The cloud is staining every sign in the plaza. My ink filter is in the apothecary; bring it so we can clean the words before they disappear.',
        discoveryHint: 'Busca el filtro de tela junto a los frascos de la botica de Plaza.',
        accept: ['filtro', 'tinta', 'letras', 'limpia'], requirements: { all: ['filtro', 'limpia la tinta', 'proteger las letras'], minimumWords: 10 }, responseMode: 'speak',
        activity: {
            type: 'sequence', title: 'Limpia las palabras', prompt: 'Ordena el rescate de los letreros antes de que la tinta los cubra.',
            choices: [{ value: 'filter', label: '🧪 Preparar el filtro' }, { value: 'wipe', label: '🧽 Limpiar la tinta' }, { value: 'seal', label: '🛡️ Proteger las letras' }, { value: 'erase', label: '🌀 Borrar el letrero' }],
            sequence: ['filter', 'wipe', 'seal'], retryText: 'Prepara el filtro, limpia con cuidado y protege lo que queda escrito.', completedText: 'Los letreros resisten. Explica para qué usarás el filtro.'
        },
        successEs: 'Los letreros aún se leen. Omar encontró una carta escrita por las familias; sus recuerdos pueden ayudar a sostener el contrahechizo.',
        successEn: 'The signs are still readable. Omar found a letter written by the families; their memories may help hold the counter-spell.',
        hints: [['Nombra qué material limpia.', 'Name what the material cleans.'], ['Di qué debe protegerse.', 'Say what must be protected.'], ['Modelo: «El filtro limpia la tinta para proteger las letras del letrero».', 'Model: “The filter cleans the ink to protect the letters on the sign.”']]
    }),
    gatherQuest({
        id: 'campaign_family_letter', level: 28, zone: 'Plaza · biblioteca', grammar: 'Pretérito · relatar recuerdos', vocabulary: ['carta', 'familias', 'recuerdan'],
        npc: 'Cronista Omar', icon: '✉️', color: '#8c6985', pos: [-30, 0, -9], voiceGender: 'male', discovery: 'plaza-family-letter',
        objectiveEs: 'Recupera la carta de las familias en la biblioteca y comparte qué recuerda sobre el pueblo.',
        objectiveEn: 'Recover the families’ letter in the library and share what it remembers about the town.',
        greetingEs: 'Los nombres están desapareciendo incluso de los recuerdos. Una carta de las primeras familias quedó en la biblioteca. Tráela: sus palabras pueden recordarnos quiénes somos cuando la tormenta llegue a la plaza.',
        greetingEn: 'Names are disappearing even from memory. A letter from the first families is in the library. Bring it: its words can remind us who we are when the storm reaches the plaza.',
        discoveryHint: 'Busca la carta antigua en la biblioteca, cerca de la entrada.',
        accept: ['carta', 'familias', 'biblioteca', 'recuerdan'], requirements: { all: ['carta de las familias', 'biblioteca', 'nombre del pueblo'], minimumWords: 10 },
        activity: {
            type: 'select', title: 'Lee el recuerdo', prompt: '¿Qué recuerdo compartido puede ayudar a que Plaza y Valle vuelvan a reconocerse?',
            choices: [{ value: 'festival', label: '🎉 El Festival de las Palabras' }, { value: 'storm', label: '🌪️ La tormenta de tinta' }, { value: 'market', label: '🧺 El precio de la fruta' }],
            answer: 'festival', retryText: 'Busca la memoria que unía a los pueblos antes de la tormenta.', completedText: 'El recuerdo está vivo. Cuéntale a Omar qué dice la carta.'
        },
        successEs: 'Las familias recuerdan el Festival de las Palabras. Ana guarda un fragmento del sello protector bajo la fuente; llévaselo para completar la defensa.',
        successEn: 'The families remember the Festival of Words. Ana has a fragment of the protective seal beneath the fountain; bring it to complete the defense.',
        hints: [['Di qué encontraste y dónde.', 'Say what you found and where.'], ['Menciona lo que recuerda la carta.', 'Mention what the letter remembers.'], ['Modelo: «Encontré la carta de las familias en la biblioteca; aún recuerdan el nombre del pueblo».', 'Model: “I found the families’ letter in the library; they still remember the town’s name.”']]
    }),
    gatherQuest({
        id: 'campaign_seal_shard', level: 29, zone: 'Plaza · fuente central', grammar: 'Si + presente · futuro de protección', vocabulary: ['esquirla', 'sello', 'proteger'],
        npc: 'Defensora Ana', icon: '🛡️', color: '#597c72', pos: [-8, 0, 2], voiceGender: 'female', discovery: 'plaza-seal-shard',
        objectiveEs: 'Busca la esquirla del sello junto a la fuente y explica cómo protegerá la plaza cuando todos hablen.',
        objectiveEn: 'Find the seal shard by the fountain and explain how it will protect the plaza when everyone speaks.',
        greetingEs: 'Una sombra enorme cubre la entrada norte. La carta despertó una última esquirla del sello bajo la fuente; recógela y ayúdame a preparar la defensa final.',
        greetingEn: 'An enormous shadow covers the north entrance. The letter awakened one last seal shard beneath the fountain; collect it and help me prepare the final defense.',
        discoveryHint: 'Busca la esquirla brillante al lado de la fuente central de Plaza.',
        accept: ['esquirla', 'sello', 'plaza', 'palabras'], requirements: { all: ['esquirla del sello', 'protege la plaza', 'palabras'], minimumWords: 10 },
        activity: {
            type: 'sequence', title: 'Prepara el sello protector', prompt: 'Ordena la defensa para unir el recuerdo, la campana y las voces.',
            choices: [{ value: 'place-shard', label: '🛡️ Colocar la esquirla' }, { value: 'ring-bell', label: '🔔 Hacer sonar la campana' }, { value: 'unite-voices', label: '🗣️ Unir las voces de los pueblos' }, { value: 'hide', label: '🙈 Esconderse en silencio' }],
            sequence: ['place-shard', 'ring-bell', 'unite-voices'], retryText: 'Coloca el sello, convoca a los pueblos y une sus voces.', completedText: 'La defensa está preparada. Explica qué protegerá el sello.'
        },
        successEs: '¡La plaza está lista para resistir! Una nube inmensa cubre la entrada norte. Reúne los tres sellos del camino y prepárate para detener la tormenta antes de que borre nuestros nombres.',
        successEn: 'Plaza is ready to hold. An enormous cloud covers the north entrance. Gather the three trail seals and prepare to stop the storm before it erases our names.',
        hints: [['Nombra el fragmento y el lugar que protege.', 'Name the fragment and the place it protects.'], ['Conecta la protección con las voces.', 'Connect the protection to the voices.'], ['Modelo: «La esquirla del sello protege la plaza si todos pronunciamos las palabras».', 'Model: “The seal shard protects the plaza if we all speak the words.”']]
    })
];
