// Editable course content. Instructors edit this via the in-game Creator panel (saved to localStorage).
import { STORY_ESCALATION_QUESTS } from './campaign.js';

export const WORD_DISCOVERIES = [
    {
        id: 'plaza-fountain',
        type: 'fountain',
        word: 'fuente',
        en: 'fountain',
        icon: '⛲',
        pos: [0, 0, 0],
        radius: 4.6,
        markerHeight: 3.2,
        example: { es: 'La fuente está en el centro.', en: 'The fountain is in the center.' }
    },
    {
        id: 'plaza-pan',
        type: 'pan',
        word: 'sartén',
        en: 'frying pan',
        icon: '🍳',
        pos: [8, 0, 2],
        markerHeight: 2.1,
        example: { es: 'La sartén está caliente.', en: 'The frying pan is hot.' }
    },
    {
        id: 'plaza-map',
        type: 'map',
        word: 'mapa',
        en: 'map',
        icon: '🗺️',
        pos: [-10, 0, 5],
        markerHeight: 2.8,
        example: { es: 'Tengo un mapa de la plaza.', en: 'I have a map of the plaza.' }
    },
    {
        id: 'plaza-ball',
        type: 'ball',
        word: 'pelota',
        en: 'ball',
        icon: '⚽',
        pos: [-36.8, 0, -17.2],
        markerHeight: 1.65,
        hideMarker: true,
        hideOnDiscovery: false,
        removeAfterQuest: 'npc_pablo',
        example: { es: 'La pelota roja está escondida al fondo de la biblioteca.', en: 'The red ball is hidden at the back of the library.' }
    },
    {
        id: 'bakery-sandwich',
        type: 'sandwich',
        word: 'bocadillo',
        en: 'sandwich',
        icon: '🥪',
        pos: [35, 0, -16.9],
        markerHeight: 2.1,
        hideMarker: true,
        hideOnDiscovery: true,
        example: { es: 'Llevo un bocadillo de la panadería a la bibliotecaria.', en: 'I am carrying a sandwich from the bakery to the librarian.' }
    },
    {
        id: 'valle-sendero',
        type: 'sign',
        word: 'sendero',
        en: 'trail',
        icon: '🪧',
        pos: [0, 0, -62],
        markerHeight: 2.7,
        example: { es: 'El sendero conecta los dos pueblos.', en: 'The trail connects the two villages.' }
    },
    {
        id: 'valle-flor',
        type: 'flower',
        word: 'flor',
        en: 'flower',
        icon: '🌼',
        pos: [-11, 0, -71],
        markerHeight: 1.7,
        hideMarker: true,
        hideOnDiscovery: true,
        example: { es: 'La flor amarilla crece junto al camino.', en: 'The yellow flower grows beside the path.' }
    },
    {
        id: 'valle-puente',
        type: 'bridge',
        word: 'puente',
        en: 'bridge',
        icon: '🌉',
        pos: [0, 0, -91],
        radius: 4,
        markerHeight: 2.9,
        example: { es: 'Cruzamos el puente para llegar al valle.', en: 'We cross the bridge to reach the valley.' }
    },
    {
        id: 'valle-cesta',
        type: 'basket',
        word: 'cesta',
        en: 'basket',
        icon: '🧺',
        pos: [-31, 0, -121.4],
        markerHeight: 2.1,
        hideMarker: true,
        hideOnDiscovery: true,
        example: { es: 'La cesta lleva provisiones desde el mercado hasta la torre.', en: 'The basket carries provisions from the market to the tower.' }
    },
    {
        id: 'valle-campana',
        type: 'bell',
        word: 'campana',
        en: 'bell',
        icon: '🔔',
        pos: [5, 0, -132],
        markerHeight: 3.1,
        example: { es: 'La campana suena al llegar al pueblo.', en: 'The bell rings when you arrive in the village.' }
    },
    {
        id: 'intro-torn-page',
        type: 'page',
        word: 'pergamino',
        en: 'parchment',
        icon: '📜',
        pos: [-28.6, 0, -17],
        markerHeight: 1.35,
        hideOnDiscovery: true,
        example: { es: 'El pergamino antiguo muestra un símbolo del Festival de las Palabras.', en: 'The old parchment shows a symbol from the Festival of Words.' }
    },
    {
        id: 'intro-ink-vial',
        type: 'vial',
        word: 'frasco de tinta',
        en: 'ink bottle',
        icon: '🧪',
        pos: [-29, 0, 30.5],
        markerHeight: 1.45,
        hideOnDiscovery: true,
        example: { es: 'El frasco de tinta revela las marcas escondidas del pergamino.', en: 'The ink bottle reveals the hidden marks on the parchment.' }
    },
    {
        id: 'intro-brass-medallion',
        type: 'medallion',
        word: 'medallón',
        en: 'medallion',
        icon: '🪙',
        pos: [4, 0, 31],
        markerHeight: 1.3,
        hideOnDiscovery: true,
        example: { es: 'El medallón de latón señala el sendero que lleva al sello.', en: 'The brass medallion points to the trail that leads to the seal.' }
    },
    {
        id: 'valle-map-fragment', type: 'page', word: 'fragmento del mapa', en: 'map fragment', icon: '🗺️',
        pos: [29, 0, -119], markerHeight: 1.4, hideOnDiscovery: true, unlockAfterQuest: 'npc_valle_maestra',
        example: { es: 'El fragmento del mapa muestra un refugio en el Valle.', en: 'The map fragment shows a shelter in the Valley.' }
    },
    {
        id: 'valle-lantern-wick', type: 'lantern', word: 'mecha', en: 'wick', icon: '🏮',
        pos: [50, 0, -140], markerHeight: 1.55, hideOnDiscovery: true, unlockAfterQuest: 'campaign_valle_map',
        example: { es: 'La mecha enciende el farol de evacuación.', en: 'The wick lights the evacuation lantern.' }
    },
    {
        id: 'valle-bell-clapper', type: 'clapper', word: 'badajo', en: 'bell clapper', icon: '🔔',
        pos: [8, 0, -128], markerHeight: 1.25, hideOnDiscovery: true, unlockAfterQuest: 'campaign_lantern',
        example: { es: 'El badajo hace sonar la campana del Valle.', en: 'The clapper rings the Valley bell.' }
    },
    {
        id: 'valle-glow-herb', type: 'flower', word: 'hierba luminosa', en: 'glowing herb', icon: '🌿',
        pos: [42, 0, -120], markerHeight: 1.35, hideOnDiscovery: true, unlockAfterQuest: 'campaign_clapper',
        example: { es: 'La hierba luminosa ayuda a proteger a las familias.', en: 'The luminous herb helps protect the families.' }
    },
    {
        id: 'valle-rescue-pennant', type: 'pennant', word: 'banderín', en: 'pennant', icon: '🚩',
        pos: [5, 0, -105], markerHeight: 2.15, hideOnDiscovery: true, unlockAfterQuest: 'campaign_herbs',
        example: { es: 'El banderín rojo señala el paso seguro.', en: 'The red pennant marks the safe passage.' }
    },
    {
        id: 'route-bridge-hinge', type: 'hinge', word: 'bisagra', en: 'hinge', icon: '🛠️',
        pos: [-5, 0, -87], markerHeight: 1.25, hideOnDiscovery: true, unlockAfterQuest: 'campaign_pennant',
        example: { es: 'La bisagra de hierro ayuda a asegurar el puente.', en: 'The iron hinge helps secure the bridge.' }
    },
    {
        id: 'route-blue-ribbon', type: 'ribbon', word: 'cinta azul', en: 'blue ribbon', icon: '🎗️',
        pos: [13, 0, -68], markerHeight: 1.35, hideOnDiscovery: true, unlockAfterQuest: 'campaign_bridge_hinge',
        example: { es: 'Sigue la cinta azul desde el puente hasta el mirador.', en: 'Follow the blue ribbon from the bridge to the lookout.' }
    },
    {
        id: 'route-amber-resin', type: 'vial', word: 'resina', en: 'resin', icon: '🧴',
        pos: [-13, 0, -76], markerHeight: 1.4, hideOnDiscovery: true, unlockAfterQuest: 'campaign_route_ribbon',
        example: { es: 'La resina protege las señales de la tinta.', en: 'The resin protects the signs from the ink.' }
    },
    {
        id: 'route-repair-plank', type: 'plank', word: 'tabla de repuesto', en: 'spare plank', icon: '🪵',
        pos: [6, 0, -98], markerHeight: 1.25, hideOnDiscovery: true, unlockAfterQuest: 'campaign_resin',
        example: { es: 'La tabla refuerza el puente antes de que suba el agua.', en: 'The plank reinforces the bridge before the water rises.' }
    },
    {
        id: 'route-warning-bell', type: 'bell', word: 'campana de aviso', en: 'warning bell', icon: '🔔',
        pos: [-6, 0, -59], markerHeight: 1.4, hideOnDiscovery: true, unlockAfterQuest: 'campaign_bridge_plank',
        example: { es: 'La campana suena cuando la niebla llega al camino.', en: 'The bell rings when fog reaches the path.' }
    },
    {
        id: 'plaza-bell-rope', type: 'rope', word: 'cuerda', en: 'rope', icon: '🪢',
        pos: [22, 0, 18], markerHeight: 1.35, hideOnDiscovery: true, unlockAfterQuest: 'campaign_warning_bell',
        example: { es: 'Lleva la cuerda desde la plaza hasta la campana.', en: 'Carry the rope from the plaza to the bell.' }
    },
    {
        id: 'plaza-north-nameplate', type: 'sign', word: 'placa con el nombre', en: 'nameplate', icon: '🪧',
        pos: [35, 0, 29], markerHeight: 2.4, hideOnDiscovery: true, unlockAfterQuest: 'campaign_bell_rope',
        example: { es: 'La placa devuelve el nombre a la entrada del pueblo.', en: 'The nameplate restores the town name at the entrance.' }
    },
    {
        id: 'plaza-ink-filter', type: 'vial', word: 'filtro de tinta', en: 'ink filter', icon: '🧪',
        pos: [-37, 0, 34], markerHeight: 1.35, hideOnDiscovery: true, unlockAfterQuest: 'campaign_nameplate',
        example: { es: 'El filtro limpia la tinta para proteger las letras.', en: 'The filter cleans the ink to protect the letters.' }
    },
    {
        id: 'plaza-family-letter', type: 'page', word: 'carta de las familias', en: 'families’ letter', icon: '✉️',
        pos: [-37, 0, -11.5], markerHeight: 1.35, hideOnDiscovery: true, unlockAfterQuest: 'campaign_ink_filter',
        example: { es: 'La carta recuerda el nombre que compartían los pueblos.', en: 'The letter remembers the name the villages shared.' }
    },
    {
        id: 'plaza-seal-shard', type: 'shard', word: 'esquirla del sello', en: 'seal shard', icon: '💠',
        pos: [6, 0, 5], markerHeight: 1.45, hideOnDiscovery: true, unlockAfterQuest: 'campaign_family_letter',
        example: { es: 'La esquirla del sello protege la plaza cuando todos pronuncian las palabras.', en: 'The seal shard protects the plaza when everyone speaks the words.' }
    }
];

const hintSet = (first, second, answer) => [first, second, answer];

export const DEFAULT_CONTENT = {
    language: 'Español',
    courseVersion: 36,
    quests: [
        {
            id: 'intro_archive_page', level: 1, zone: 'Plaza → biblioteca', grammar: 'Pretérito · encontrar un objeto', vocabulary: ['encontré', 'página', 'biblioteca'],
            npc: 'Archivista Inés', icon: '📜', color: '#7e678f', pos: [-33, 0, -14], voiceGender: 'female', voiceAge: 'elder', sharedCharacter: 'ines',
            objective: { es: 'Busca en la biblioteca la página rota del antiguo Festival de las Palabras. Cuando la encuentres, dile a Inés que ya la tienes.', en: 'Find the torn page from the old Festival of Words in the library. Once you find it, tell Inés you have it.' },
            greeting: { es: 'Hola, soy Inés. La biblioteca guarda nuestra última esperanza.', en: 'Hello, I’m Inés. The library holds our last hope.' },
            requiredDiscovery: 'intro-torn-page',
            answerAlternatives: ['la tengo', 'ya la tengo', 'sí la tengo', 'tengo la página', 'ya tengo la página', 'tengo el pergamino', 'la tengo aquí', 'la encontré', 'ya la encontré', 'sí la encontré', 'encontré la página', 'ya encontré la página', 'encontré el pergamino', 'la he encontrado', 'la hallé', 'ya la hallé', 'traigo la página', 'ya traigo la página', 'traje la página', 'recogí la página', 'aquí está', 'aquí la tienes', 'la encontré en la biblioteca', 'encontré la página en la biblioteca', 'i have it', 'i have the page', 'i found it', 'i found the torn page'], 
            requiredDiscoveryHint: 'Entra en la biblioteca y busca el pergamino roto junto a los estantes del fondo.',
            accept: ['encontré', 'encontre', 'página', 'pagina'],
            requirements: { all: ['encontre la pagina', 'en la biblioteca'], minimumWords: 6 },
            responseMode: 'type',
            activity: {
                type: 'select', title: 'Lee el fragmento recuperado',
                prompt: '¿A qué celebración pertenece el símbolo que aparece en la página?',
                choices: [
                    { value: 'festival-page', label: '🎉 El Festival de las Palabras' },
                    { value: 'market-list', label: '🧺 La lista del mercado' },
                    { value: 'weather-note', label: '🌦️ Un informe del tiempo' }
                ],
                answer: 'festival-page', retryText: 'Busca la referencia a la antigua celebración que unía a Plaza y Valle.',
                completedText: '¡Pista identificada! Ahora dile a Inés que ya tienes la página o que la encontraste.',
                success: { es: '¡Es del Festival de las Palabras! La página está cubierta de tinta fresca. Rosa, la boticaria, tiene un frasco que puede revelar las marcas.', en: 'It is from the Festival of Words! Fresh ink covers the page. Rosa the apothecary has a bottle that may reveal the marks.' }
            },
            success: { es: '¡La encontraste! La página muestra un símbolo incompleto. Necesitamos tinta especial para leer las marcas ocultas; busca a Rosa en la botica.', en: 'You found it! The page shows an incomplete symbol. We need special ink to read the hidden marks; find Rosa at the apothecary.' },
            hints: hintSet(
                { es: 'Busca dentro de la biblioteca, cerca de los estantes del fondo.', en: 'Search inside the library, near the shelves at the back.' },
                { es: 'Después de recogerla, puedes decir que ya la tienes o que la encontraste.', en: 'After collecting it, you can say you have it or that you found it.' },
                { es: 'Por ejemplo: «La tengo», «Ya la encontré» o «Encontré la página en la biblioteca».', en: 'For example: “I have it,” “I found it,” or “I found the page in the library.”' }
            )
        },
        {
            id: 'intro_apothecary_ink', level: 2, zone: 'Botica · interior', grammar: 'Llevar + objeto · expresar finalidad', vocabulary: ['frasco', 'tinta', 'revelar'],
            npc: 'Boticaria Rosa', icon: '🧪', color: '#628875', pos: [-33, 0, 36], voiceGender: 'female',
            objective: { es: 'Recoge el frasco de tinta de la botica y explica para qué lo llevarás.', en: 'Collect the ink bottle from the apothecary and explain what you will use it for.' },
            greeting: { es: 'Inés dice que encontraste una página del festival. Mi frasco de tinta reveladora se cayó junto a los estantes de la botica. Recógelo: nos ayudará a ver las marcas que la tormenta ocultó.', en: 'Inés says you found a festival page. My revealing-ink bottle fell beside the apothecary shelves. Pick it up: it will help us see the marks hidden by the storm.' },
            requiredDiscovery: 'intro-ink-vial',
            requiredDiscoveryHint: 'Busca el frasco de tinta en los estantes de la botica y vuelve con Rosa.',
            accept: ['traigo', 'frasco', 'tinta'],
            requirements: { all: ['traigo el frasco', 'revelar la tinta'], minimumWords: 8 },
            responseMode: 'speak',
            activity: {
                type: 'select', title: 'Prepara la tinta reveladora',
                prompt: '¿Qué debes usar para limpiar el pergamino sin borrar sus marcas?',
                choices: [
                    { value: 'soft-brush', label: '🖌️ Un pincel suave y tinta reveladora' },
                    { value: 'eraser', label: '🧽 Una goma de borrar' },
                    { value: 'fire', label: '🔥 Una llama caliente' }
                ],
                answer: 'soft-brush', retryText: 'Elige una herramienta delicada que permita ver las marcas sin dañar el papel.',
                completedText: 'La tinta está lista. Ahora explica en voz alta para qué la llevas.',
                success: { es: '¡Buena elección! Las marcas forman el borde de un medallón. Bruno, el herrero, puede reconstruirlo.', en: 'Good choice! The marks form the edge of a medallion. Bruno the blacksmith can restore it.' }
            },
            success: { es: '¡Frasco recuperado! La tinta revela el borde de un medallón. Llévala en tu respuesta para que podamos descifrar la pista.', en: 'Bottle recovered! The ink reveals the edge of a medallion. Tell me what you will use it for so we can decipher the clue.' },
            hints: hintSet(
                { es: 'Nombra el frasco y explica qué puede revelar.', en: 'Name the bottle and explain what it can reveal.' },
                { es: 'Usa «traigo el frasco» y «revelar la tinta».', en: 'Use “I bring the bottle” and “reveal the ink.”' },
                { es: 'Modelo: «Traigo el frasco para revelar la tinta del mapa».', en: 'Model: “I bring the bottle to reveal the ink on the map.”' }
            )
        },
        {
            id: 'intro_smith_medallion', level: 3, zone: 'Herrería · interior', grammar: 'Describir un objeto y dar una dirección', vocabulary: ['medallón', 'latón', 'sendero', 'sello'],
            npc: 'Herrero Bruno', icon: '🪙', color: '#9b7053', pos: [0, 0, 40], voiceGender: 'male',
            objective: { es: 'Recoge el medallón de latón en la herrería y explica qué camino señala para encontrar el sello.', en: 'Collect the brass medallion in the smithy and explain which route it points to for finding the seal.' },
            greeting: { es: 'Rosa me contó lo de la página. Un medallón antiguo apareció en mi taller después de la tormenta. Está junto al banco de trabajo: recógelo y ayúdame a leer la dirección grabada.', en: 'Rosa told me about the page. An old medallion appeared in my workshop after the storm. It is by the workbench: collect it and help me read the engraved direction.' },
            requiredDiscovery: 'intro-brass-medallion',
            requiredDiscoveryHint: 'Entra en la herrería y recoge el medallón de latón junto al banco de trabajo.',
            accept: ['medallón', 'medallon', 'latón', 'laton', 'sendero', 'sello'],
            requirements: { all: ['medallon de laton', 'sendero', 'sello'], minimumWords: 9 },
            responseMode: 'type',
            activity: {
                type: 'sequence', title: 'Descifra el medallón',
                prompt: 'Ordena los pasos para revelar la dirección sin dañar la inscripción.',
                choices: [
                    { value: 'clean', label: '🧹 Limpiar con cuidado el medallón' },
                    { value: 'align', label: '🪙 Alinear las marcas con la página' },
                    { value: 'read', label: '🧭 Leer la dirección del sendero' },
                    { value: 'hammer', label: '🔨 Golpear la inscripción' }
                ],
                sequence: ['clean', 'align', 'read'],
                retryText: 'Primero limpia el objeto, después alinea las pistas y al final lee la dirección.',
                completedText: '¡La dirección aparece! Ahora escribe qué señala el medallón.'
            },
            success: { es: '¡La página, la tinta y el medallón encajan! La pista señala tres sellos a lo largo del sendero, el puente y la campana del Valle. La tormenta empezó cerca de la panadería; busca a Lucía para iniciar la ruta.', en: 'The page, ink, and medallion fit together! The clue points to three seals along the trail, bridge, and Valley bell. The storm began near the bakery; find Lucía to start the route.' },
            hints: hintSet(
                { es: 'Menciona de qué metal está hecho y qué lugar indica.', en: 'Say what metal it is made from and which place it indicates.' },
                { es: 'Incluye «medallón de latón», «sendero» y «sello».', en: 'Include “brass medallion,” “trail,” and “seal.”' },
                { es: 'Modelo: «El medallón de latón señala el sendero hacia el sello».', en: 'Model: “The brass medallion points to the trail leading to the seal.”' }
            )
        },
        {
            id: 'npc_panadera', level: 4, zone: 'Panadería · interior', grammar: 'Querer + sustantivo · cortesía', vocabulary: ['barra', 'pan', 'por favor'],
            npc: 'Panadera Lucía', icon: '🥖', color: '#e07a4f', pos: [33, 0, -14], voiceGender: 'female',
            objective: { es: 'Elige una barra de pan y pídela en voz alta con cortesía.', en: 'Choose a loaf and order it aloud politely.' },
            greeting: { es: '¡{{playerExplorer}} de las palabras! Una tormenta de tinta ha borrado los nombres de mis frascos. Si sigue cubriendo los letreros de los pueblos, ¡desaparecerán del mapa! Ayúdame a preparar un pedido mientras buscamos cómo detenerla.', en: 'Word Explorer! An ink storm has erased the names on my jars. If it keeps covering the village signs, they’ll vanish from the map! Help me prepare an order while we look for a way to stop it.' },
            accept: ['quiero', 'pan'],
            requirements: { all: ['quiero', 'una barra de pan', 'por favor'], minimumWords: 6 },
            responseMode: 'speak',
            activity: {
                type: 'select', title: 'Prepara el pedido',
                prompt: 'La clienta pidió una barra de pan. Elige el producto correcto para el mostrador.',
                choices: [
                    { value: 'barra-pan', label: '🥖 Barra de pan' },
                    { value: 'croissant', label: '🥐 Croissant' },
                    { value: 'tarta', label: '🍰 Tarta' }
                ],
                answer: 'barra-pan', retryText: 'Fíjate bien en lo que pidió: una barra de pan.',
                completedText: 'Pedido listo. Ahora hazlo en voz alta.',
                success: { es: '¡Bien elegido! La barra está lista. Ahora pide el pan en voz alta.', en: 'Good choice! The loaf is ready. Now order the bread aloud.' }
            },
            success: { es: '¡Pedido salvado! La primera palabra vuelve al letrero. Una mancha de tinta apunta hacia la plaza; avisa a los demás.', en: 'Order saved! The first word is back on the sign. An ink stain points toward the plaza; warn the others.' },
            hints: hintSet(
                { es: 'Usa «quiero» para decir lo que deseas.', en: 'Use “quiero” to say what you would like.' },
                { es: 'Pide «una barra de pan» y añade «por favor».', en: 'Ask for “una barra de pan” and add “por favor”.' },
                { es: 'Modelo: «Quiero una barra de pan, por favor».', en: 'Model: “Quiero una barra de pan, por favor”.' }
            )
        },
        {
            id: 'npc_pablo', level: 5, zone: 'Plaza · junto a la fuente', grammar: 'Preguntar dónde está algo · estar + lugar', vocabulary: ['dónde', 'estar', 'biblioteca', 'estanterías'],
            npc: 'Niño Pablo', icon: '⚽', color: '#4f8fe0', pos: [-7, 0, -2], voiceGender: 'male',
            objective: { es: 'Encuentra la pelota de Pablo escondida dentro de la biblioteca y vuelve para decirle dónde está.', en: 'Find Pablo’s ball hidden inside the library and tell him where it is.' },
            greeting: { es: 'Mi pelota desapareció entre la ráfaga de tinta y no sé dónde buscar. ¿Me ayudas a encontrarla y luego me dices dónde apareció?', en: 'My ball disappeared in the ink gust, and I don’t know where to look. Can you help me find it and then tell me where it turned up?' },
            requiredDiscovery: 'plaza-ball',
            requiredDiscoveryHint: 'Primero busca la pelota en la biblioteca, junto a las estanterías del fondo. Después vuelve con Pablo.',
            accept: ['pelota', 'biblioteca', 'está', 'esta'],
            requirements: { any: [['está en la biblioteca', 'está dentro de la biblioteca', 'al fondo de la biblioteca', 'junto a las estanterías']], minimumWords: 4 },
            success: { es: '¡Gracias por encontrarla y decirme dónde estaba! Ya no se me perderá otra vez.', en: 'Thanks for finding it and telling me where it was! I won’t lose it again.' },
            hints: hintSet(
                { es: 'Cuando preguntas por un lugar, usa «¿Dónde está…?»', en: 'When asking about a location, use “¿Dónde está…?”' },
                { es: 'Después de encontrarla, responde con «Está en…» y nombra el lugar.', en: 'After finding it, answer with “Está en…” and name the place.' },
                { es: 'Modelo: «La pelota está al fondo de la biblioteca, junto a las estanterías».', en: 'Model: “The ball is at the back of the library, by the shelves.”' }
            )
        },
        {
            id: 'npc_marta', level: 6, zone: 'Plaza · puesto de guardia y estación', grammar: 'Recomendar un medio de transporte y un destino', vocabulary: ['autobús', 'transporte', 'Valle'],
            npc: 'Guardia Marta', icon: '🧭', color: '#6a9a4a', pos: [0, 0, 9], voiceGender: 'female',
            objective: { es: 'Ayuda a un viajero perdido: dile qué transporte tomar desde esta estación para llegar al Valle.', en: 'Help a lost traveler: tell them which transport to take from this station to reach the Valley.' },
            greeting: { es: 'La estación está aquí, junto al puesto. Un viajero acaba de llegar y quiere ir al Valle. ¿Qué transporte le aconsejas tomar y hacia dónde va?', en: 'The station is right here beside the guard post. A traveler has just arrived and wants to reach the Valley. What transport do you recommend, and where is it going?' },
            accept: ['autobús', 'autobus', 'bus', 'valle', 'autocar', 'viaja', 'sale', 'lleva', 'tomar'],
            requirements: { any: [['autobús', 'autobus', 'bus', 'autocar'], ['valle', 'pueblo del valle']], minimumWords: 3 },
            answerAlternatives: ['el autobús va al valle', 'el bus va al valle', 'toma el autobús hacia el valle', 'toma el bus hacia el valle', 'el autobús sale para el valle', 'el autobus sale hacia el valle', 'nos lleva al valle', 'viaja en autobús al valle', 'puede tomar el autobús al valle'],
            success: { es: '¡Exacto! Desde esta estación el autobús sale hacia el Valle. Ahora los viajeros podrán llegar al otro pueblo.', en: 'Exactly! The bus from this station goes to the Valley. Now travelers can reach the other village.' },
            hints: hintSet(
                { es: 'Menciona el medio de transporte que sale de aquí.', en: 'Name the transport that leaves from here.' },
                { es: 'Añade el destino que aparece en el letrero: Valle.', en: 'Add the destination shown on the sign: the Valley.' },
                { es: 'Puedes decir: «Toma el autobús hacia el Valle».', en: 'You can say: “Take the bus to the Valley.”' }
            )
        },
        {
            id: 'npc_ines', level: 7, zone: 'Biblioteca · interior', grammar: 'Subjuntivo después de «quiero/recomienda un libro que…»', vocabulary: ['libro', 'emocionante', 'aventura'],
            npc: 'Archivista Inés', icon: '📚', color: '#805b9c', pos: [-33, 0, -14], voiceGender: 'female', voiceAge: 'elder', sharedCharacter: 'ines',
            requiredDiscoveries: ['intro-torn-page', 'intro-ink-vial', 'intro-brass-medallion'],
            requiredDiscoveryHint: 'Antes de descifrar la leyenda, recupera la página rota, el frasco de tinta y el medallón de latón.',
            objective: { es: 'Combina la página, la tinta y el medallón para encontrar la leyenda que revela cómo detener la amenaza de la tormenta.', en: 'Combine the page, ink, and medallion to find the legend that reveals how to stop the threat behind the storm.' },
            greeting: { es: '¿Me recomiendas un libro de aventuras que sea emocionante?', en: 'Can you recommend an exciting adventure book?' },
            accept: ['libro', 'recomienda', 'recomiéndame'],
            requirements: { all: ['recomiendame un libro', 'que sea emocionante', 'aventura'], patterns: ['\\bque\\s+sea\\b'], minimumWords: 8 },
            responseMode: 'type',
            activity: {
                type: 'select', title: 'Encuentra el libro',
                prompt: 'Inés necesita una historia que revele cómo detener la amenaza oculta en la tormenta. Selecciona el libro de aventuras.',
                choices: [
                    { value: 'adventure', label: '✨ La leyenda de las palabras mágicas' },
                    { value: 'cookbook', label: '🍲 Recetas de la abuela' },
                    { value: 'dictionary', label: '📘 Diccionario ilustrado' }
                ],
                answer: 'adventure', retryText: 'Busca una historia de viaje y aventura.',
                completedText: 'Libro seleccionado. Ahora escribe tu recomendación en español.',
                success: { es: '¡Has encontrado una aventura perfecta! Ahora escribe tu recomendación.', en: 'You found the perfect adventure! Now type your recommendation.' }
            },
            success: { es: '¡La campana del Valle puede detenerla! Reúne los tres sellos.', en: 'The Valley bell can stop it! Gather the three seals.' },
            hints: hintSet(
                { es: 'Expresa una recomendación e incluye la palabra «que».', en: 'Make a recommendation and include the word “que”.' },
                { es: 'Después de «un libro que…», prueba el subjuntivo «sea».', en: 'After “un libro que…”, try the subjunctive “sea”.' },
                { es: 'Modelo: «Recomiéndame un libro que sea emocionante y tenga una aventura».', en: 'Model: “Recomiéndame un libro que sea emocionante y tenga una aventura”.' }
            )
        },
        {
            id: 'side_lunch_biblioteca', level: 7, optional: true, unlockAfter: 'npc_ines', zone: 'Recado · biblioteca → panadería → biblioteca', grammar: 'Pedir y entregar comida con «llevar»', vocabulary: ['bocadillo', 'bibliotecaria', 'almuerzo'],
            npc: 'Ayudante Alma', icon: '🥪', color: '#b56c45', pos: [-36, 0, -12], voiceGender: 'female',
            objective: { es: 'Ve a la panadería, recoge el bocadillo del mostrador y tráelo de vuelta para Inés.', en: 'Go to the bakery, pick up the sandwich from the counter, and bring it back for Inés.' },
            greeting: { es: 'Inés lleva horas copiando la leyenda de la tormenta de tinta y no puede dejar la biblioteca ni un minuto. Me pidió que te preguntara: ¿puedes correr a la panadería, recoger un bocadillo para su almuerzo y traérselo?', en: 'Inés has been copying the ink-storm legend for hours and cannot leave the library for even a minute. She asked me to ask you: can you run to the bakery, pick up a sandwich for her lunch, and bring it back to her?' },
            requiredDiscovery: 'bakery-sandwich',
            requiredDiscoveryHint: 'El bocadillo está en el mostrador de la panadería. Recógelo y vuelve a la biblioteca con Alma.',
            accept: ['bocadillo', 'bibliotecaria', 'almuerzo', 'llevo'],
            requirements: { all: ['bocadillo', 'bibliotecaria', 'almuerzo'], minimumWords: 9 },
            responseMode: 'type',
            success: { es: '¡Recado cumplido! Le llevaré el bocadillo a Inés para que pueda seguir copiando el contrahechizo.', en: 'Errand complete! I will take the sandwich to Inés so she can keep copying the counter-spell.' },
            hints: hintSet(
                { es: 'Di quién recibe la comida y para qué momento del día es.', en: 'Say who receives the food and what meal it is for.' },
                { es: 'Usa «llevo un bocadillo» y menciona a la bibliotecaria y el almuerzo.', en: 'Use “llevo un bocadillo” and mention the librarian and lunch.' },
                { es: 'Modelo: «Le llevo un bocadillo a la bibliotecaria para el almuerzo».', en: 'Model: “I am bringing the librarian a sandwich for lunch.”' }
            )
        },
        {
            id: 'side_child_sofia', level: 7, optional: true, unlockAfter: 'npc_ines', zone: 'Plaza · mesa de mapas', grammar: 'Conectores para dar indicaciones', vocabulary: ['plaza', 'sendero', 'puente', 'valle'],
            npc: 'Sofía, cartógrafa joven', icon: '🗺️', color: '#5a8f72', pos: [13, 0, 4], voiceGender: 'female',
            objective: { es: 'Ayuda a Sofía a restaurar el mapa y describe por escrito la ruta que une la Plaza con el Valle.', en: 'Help Sofia restore the map and write the route that connects Plaza to the Valley.' },
            greeting: { es: '¡Hola! Soy Sofía, la cartógrafa más joven de la Plaza. La tormenta de tinta borró el camino del mapa. Si ordenamos los lugares y escribimos la ruta, podré guiar a las familias hasta el Valle.', en: 'Hi! I’m Sofia, the youngest mapmaker in Plaza. The ink storm wiped the trail off our map. If we put the places in order and write the route, I can guide the families to the Valley.' },
            accept: ['plaza', 'sendero', 'puente', 'valle'],
            requirements: { all: ['plaza', 'sendero', 'puente', 'valle'], minimumWords: 8 },
            responseMode: 'type',
            activity: {
                type: 'sequence', title: 'Restaura la ruta del mapa',
                prompt: 'Ordena los lugares desde la Plaza hasta el Valle.',
                choices: [
                    { value: 'plaza', label: '⛲ Plaza' },
                    { value: 'sendero', label: '🌿 Sendero' },
                    { value: 'puente', label: '🌉 Puente' },
                    { value: 'valle', label: '🏘️ Valle' },
                    { value: 'torre', label: '🔔 Torre' }
                ],
                sequence: ['plaza', 'sendero', 'puente', 'valle'],
                retryText: 'Piensa en el camino real: primero salimos de la Plaza, después llegamos al puente y al otro lado está el Valle.',
                completedText: '¡El mapa vuelve a tener sentido! Ahora escribe la ruta en español.'
            },
            success: { es: '¡Mapa restaurado! Llevaré copias a las familias y me uniré al equipo como cartógrafa para que nadie se pierda.', en: 'The map is restored! I’ll take copies to the families and join the team as its mapmaker so no one gets lost.' },
            hints: hintSet(
                { es: 'Nombra los cuatro lugares en el orden en que los recorres.', en: 'Name the four places in the order you travel through them.' },
                { es: 'Usa «primero», «después» y verbos como «seguir» y «cruzar».', en: 'Use “first,” “then,” and verbs such as “follow” and “cross.”' },
                { es: 'Modelo: «Salimos de la Plaza, seguimos el sendero, cruzamos el puente y llegamos al Valle».', en: 'Model: “We leave Plaza, follow the trail, cross the bridge, and reach the Valley.”' }
            )
        },
        {
            id: 'npc_tomas', level: 8, zone: 'Huerto · al norte del pueblo', grammar: 'Comparativos + condicional real: «si… tendremos…»', vocabulary: ['manzanas', 'recoger', 'más… que'],
            npc: 'Frutero Tomás', icon: '🍎', color: '#56844d', pos: [-37, 0, -41], voiceGender: 'male',
            objective: { es: 'Compara la cosecha y explica qué pasará si recogemos la fruta.', en: 'Compare the harvest and explain what will happen if we gather the fruit.' },
            greeting: { es: 'La tormenta de tinta borró los nombres de mis manzanas y la cosecha casi se pierde. Si las recogemos ahora, ¿qué tendremos para alimentar a quienes defienden el Valle?', en: 'The ink storm erased the names on my apples and nearly ruined the harvest. If we pick them now, what will we have to feed the Valley’s defenders?' },
            accept: ['manzana', 'recogemos', 'tendremos', 'más'],
            requirements: { all: ['si', 'manzanas', 'tendremos', 'mas', 'que ayer'], patterns: ['\\bm[aá]s\\s+\\w+\\s+que\\b'], minimumWords: 9 },
            success: { es: '¡La cosecha está a salvo! Tendremos provisiones para cruzar el río y seguir el rastro de la tormenta.', en: 'The harvest is safe! We will have supplies to cross the river and follow the storm’s trail.' },
            hints: hintSet(
                { es: 'Conecta una condición con su resultado usando «si».', en: 'Connect a condition to its result using “si”.' },
                { es: 'Compara cantidades con «más… que» y usa el futuro para el resultado.', en: 'Compare amounts with “más… que” and use the future for the result.' },
                { es: 'Modelo: «Si recogemos las manzanas, tendremos más fruta que ayer».', en: 'Model: “Si recogemos las manzanas, tendremos más fruta que ayer”.' }
            )
        },
        {
            id: 'npc_elena', level: 9, zone: 'Río · orilla sur', grammar: 'Pretérito: contar una experiencia pasada', vocabulary: ['ayer', 'página', 'ver', 'puente'],
            npc: 'Pescadora Elena', icon: '🐟', color: '#438c9a', pos: [15, 0, 46], voiceGender: 'female',
            objective: { es: 'Cuenta qué ocurrió ayer en el río y qué pista viste cerca del puente.', en: 'Tell what happened at the river yesterday and what clue you saw near the bridge.' },
            greeting: { es: 'La corriente trajo una página arrancada del libro de Inés. La tinta todavía se mueve y señala hacia la posada. ¿Qué viste ayer cerca del puente?', en: 'The current carried a torn page from Inés’s book. The ink is still moving and points toward the inn. What did you see yesterday near the bridge?' },
            accept: ['ayer', 'pesqué', 'encontré', 'vi', 'puente'],
            requirements: { all: ['ayer', 'cerca del puente'], patterns: ['\\b(?:pesqu[eé]|vi|encontr[eé]|cog[ií]|atrap[eé])\\b'], minimumWords: 8 },
            success: { es: '¡Era una pista de la tormenta de tinta! La página señala la posada; Mateo sabe cómo llegar al puente.', en: 'It was a clue from the ink storm! The page points to the inn; Mateo knows the way to the bridge.' },
            hints: hintSet(
                { es: 'Habla de algo que ya ocurrió: sitúa la historia en «ayer».', en: 'Talk about something that already happened: place the story in “ayer”.' },
                { es: 'El pretérito de «ver» para «yo» es «vi»; cuenta qué apareció junto al puente.', en: 'The preterite of “ver” for “I” is “vi”; tell what appeared near the bridge.' },
                { es: 'Modelo: «Ayer vi una página de Inés cerca del puente».', en: 'Model: “Yesterday I saw one of Inés’s pages near the bridge”.' }
            )
        },
        {
            id: 'npc_mateo', level: 10, zone: 'Posada · interior', grammar: 'Petición condicional + infinitivo: «¿Podría decirme cómo llegar…?»', vocabulary: ['podría', 'decirme', 'llegar', 'puente'],
            npc: 'Posadero Mateo', icon: '🛎️', color: '#a66049', pos: [33, 0, 13], voiceGender: 'male',
            objective: { es: 'Ordena los pasos de la ruta y escribe una pregunta cortés por indicaciones.', en: 'Put the route steps in order and type a polite question for directions.' },
            greeting: { es: 'Los viajeros están perdidos: la tormenta borró las señales. Organiza esta ruta de rescate y pregunta con cortesía cómo llegar al puente desde la biblioteca.', en: 'The travelers are lost: the storm wiped away the signs. Organize this rescue route and politely ask how to get to the bridge from the library.' },
            accept: ['podría', 'podrias', 'puente', 'biblioteca'],
            requirements: { all: ['podria', 'decirme', 'como llegar', 'puente', 'biblioteca'], patterns: ['\\bpodr[ií]a\\s+decirme\\b'], minimumWords: 9 },
            responseMode: 'type',
            activity: {
                type: 'sequence', title: 'Ordena la ruta',
                prompt: 'Antes de explicar el camino, coloca estos pasos en el orden correcto desde la biblioteca hasta el puente.',
                choices: [
                    { value: 'leave-library', label: '🚪 Salir de la biblioteca' },
                    { value: 'cross-plaza', label: '⛲ Cruzar la plaza' },
                    { value: 'follow-river', label: '🌊 Seguir el camino hacia el río' },
                    { value: 'return-library', label: '↩️ Volver a la biblioteca' }
                ],
                sequence: ['leave-library', 'cross-plaza', 'follow-river'],
                retryText: 'Ese paso no va todavía. Piensa qué harías primero al salir de la biblioteca.',
                completedText: 'Ruta organizada. Ahora escribe una pregunta cortés por indicaciones.',
                success: { es: '¡Ruta lista! Ahora escribe cómo pedirías estas indicaciones con cortesía.', en: 'Route ready! Now type how you would politely ask for these directions.' }
            },
            success: { es: 'Ya pueden seguir la ruta segura. Pilar espera fuera del pueblo: ayúdala a guiar a todos por el sendero.', en: 'They can follow the safe route now. Pilar is waiting outside town: help her guide everyone along the trail.' },
            hints: hintSet(
                { es: 'Para sonar más cortés, usa una forma condicional de «poder».', en: 'To sound more polite, use a conditional form of “poder”.' },
                { es: 'Une «¿Podría decirme…?» con «cómo llegar» y los dos lugares.', en: 'Join “¿Podría decirme…?” with “cómo llegar” and both places.' },
                { es: 'Modelo: «¿Podría decirme cómo llegar al puente desde la biblioteca?»', en: 'Model: “¿Podría decirme cómo llegar al puente desde la biblioteca?”' }
            )
        },
        {
            id: 'npc_pilar', level: 11, zone: 'Sendero del mirador · fuera del pueblo', grammar: 'Imperativo formal + subjuntivo con «cuando»', vocabulary: ['siga', 'cruce', 'sendero', 'mirador'],
            npc: 'Guía Pilar', icon: '🥾', color: '#587f78', pos: [0, 0, -52], voiceGender: 'female',
            objective: { es: 'Da una ruta de varios pasos usando el imperativo formal y el subjuntivo.', en: 'Give a multi-step route using the formal imperative and the subjunctive.' },
            greeting: { es: '¡La niebla de tinta viene detrás de nosotros! Marca una ruta segura para que las familias puedan cruzar el sendero y llegar al puente.', en: 'The ink fog is right behind us! Give families a safe route across the trail to the bridge.' },
            accept: ['siga', 'sendero', 'mirador', 'cruce'],
            requirements: { all: ['para llegar', 'al mirador', 'siga', 'sendero', 'cruce', 'cuando llegue'], patterns: ['\\bcuando\\s+llegue\\b'], minimumWords: 12 },
            success: { es: '¡La ruta está a salvo! Mira: la nube cruza el puente hacia el Valle. Hay que seguirla antes de que borre el segundo pueblo.', en: 'The route is safe! Look: the cloud is crossing the bridge toward the Valley. We must follow before it erases the second village.' },
            hints: hintSet(
                { es: 'Ordena las instrucciones con conectores: primero, después y al final.', en: 'Order the instructions with connectors: first, next, and finally.' },
                { es: 'Usa el imperativo formal «siga» y «cruce»; después de «cuando», usa «llegue».', en: 'Use the formal commands “siga” and “cruce”; after “cuando”, use “llegue”.' },
                { es: 'Modelo: «Para llegar al mirador, siga el sendero y cruce el puente cuando llegue al río».', en: 'Model: “To reach the viewpoint, follow the trail and cross the bridge when you reach the river”.' }
            )
        },
        {
            id: 'side_botanica_sendero', level: 12, optional: true, unlockAfter: 'npc_pilar', zone: 'Sendero del valle · pradera de flores', grammar: 'Adjetivos y descripciones sensoriales', vocabulary: ['flores', 'amarillas', 'hojas', 'aroma'],
            npc: 'Botánica Mar', icon: '🌼', color: '#7b9b45', pos: [12, 0, -73], voiceGender: 'female',
            objective: { es: 'Busca una flor amarilla en el sendero y tráele a Mar una muestra para su tinta protectora.', en: 'Find a yellow flower on the trail and bring Mar a sample for her protective ink.' },
            greeting: { es: 'La tinta de la tormenta no se quita con agua. ¡Necesito polen de una flor amarilla para preparar una tinta que proteja las palabras! Encuentra una en el sendero y tráeme una descripción.', en: 'The storm ink will not wash off. I need pollen from a yellow flower to make ink that protects words! Find one on the trail and bring me a description.' },
            requiredDiscovery: 'valle-flor',
            requiredDiscoveryHint: 'Busca la flor amarilla junto al sendero entre el puente y el Valle, luego vuelve con Mar.',
            accept: ['flores', 'aroma', 'hojas'],
            requirements: { all: ['flores amarillas', 'aroma dulce'], minimumWords: 7 },
            responseMode: 'type',
            activity: {
                type: 'select', title: 'Encuentra la planta correcta',
                prompt: 'Mar busca una planta con flores amarillas y hojas verdes. Elige la ilustración adecuada.',
                choices: [
                    { value: 'yellow-wildflowers', label: '🌼 Flores amarillas y hojas verdes' },
                    { value: 'red-berries', label: '🍓 Frutos rojos' },
                    { value: 'pine-branch', label: '🌲 Rama de pino' }
                ],
                answer: 'yellow-wildflowers', retryText: 'Busca flores amarillas con hojas verdes.',
                completedText: '¡Planta identificada! Ahora descríbela por escrito en español.'
            },
            success: { es: '¡Qué buena descripción! Añadiré esas palabras a mi cuaderno del valle.', en: 'What a good description! I will add those words to my valley notebook.' },
            hints: hintSet(
                { es: 'Empieza por nombrar el color de las flores.', en: 'Start by naming the color of the flowers.' },
                { es: 'Añade qué color tienen las hojas y cómo huele la planta.', en: 'Add the color of the leaves and how the plant smells.' },
                { es: 'Modelo: «Las flores amarillas tienen un aroma dulce y las hojas son verdes».', en: 'Model: “The yellow flowers have a sweet scent and the leaves are green”.' }
            )
        },
        {
            id: 'npc_valle_guia', level: 12, zone: 'Camino entre pueblos · puente de piedra', grammar: 'Imperativo y conectores de secuencia', vocabulary: ['salir', 'sendero', 'cruzar', 'llegar'],
            npc: 'Guía Lucía', icon: '🗺️', color: '#3c8b86', pos: [0, 0, -88], voiceGender: 'female',
            objective: { es: 'Cruza el puente bajo la niebla y enseña a los dos pueblos la ruta para reunirse.', en: 'Cross the bridge through the fog and teach both villages the route to reunite.' },
            greeting: { es: '¡Has alcanzado el puente antes de que la tormenta de tinta lo cubra! La ruta está casi borrada. Guía a los viajeros desde la plaza hasta el Valle para advertir al otro pueblo.', en: 'You reached the bridge before the ink storm covers it! The route is almost erased. Guide travelers from the plaza to the Valley to warn the other village.' },
            accept: ['sendero', 'puente', 'valle', 'sal'],
            requirements: { all: ['sal de la plaza', 'sigue el sendero', 'cruza el puente', 'llega al pueblo'], minimumWords: 12 },
            responseMode: 'type',
            success: { es: '¡Ruta clara! Ya puedes guiar a cualquiera entre los dos pueblos. Omar prepara provisiones en el mercado del Valle.', en: 'Clear route! You can guide anyone between the villages now. Omar is preparing supplies at the Valley market.' },
            hints: hintSet(
                { es: 'Cuenta la ruta en orden: empieza en la plaza y termina en el Valle.', en: 'Tell the route in order: start in the plaza and finish in the Valley.' },
                { es: 'Incluye el sendero y el puente con verbos de acción.', en: 'Include the trail and bridge with action verbs.' },
                { es: 'Modelo: «Sal de la plaza, sigue el sendero, cruza el puente y llega al pueblo».', en: 'Model: “Leave the plaza, follow the trail, cross the bridge, and reach the village”.' }
            )
        },
        {
            id: 'npc_valle_mercado', level: 13, zone: 'Valle de las Palabras · mercado', grammar: 'Pedir productos con cortesía', vocabulary: ['miel', 'queso', 'manzanas', 'canasta'],
            npc: 'Mercader Omar', icon: '🧺', color: '#a45f56', pos: [-20, 0, -113], voiceGender: 'male',
            objective: { es: 'Prepara las provisiones para la guardia y pide la compra en voz alta con cortesía.', en: 'Prepare supplies for the watch and politely order them aloud.' },
            greeting: { es: '¡{{playerWelcome}} al Valle! La tormenta de tinta avanza hacia la torre. Prepara comida para el equipo que protegerá la campana y pide todo con cortesía.', en: 'Welcome to the Valley! The ink storm is advancing toward the tower. Prepare food for the team that will protect the bell, and order everything politely.' },
            accept: ['queso', 'miel', 'manzanas', 'quisiera'],
            requirements: { all: ['quisiera', 'queso', 'miel', 'manzanas'], minimumWords: 7 },
            responseMode: 'speak',
            activity: {
                type: 'select', title: 'Prepara la cesta para el viaje',
                prompt: '{{playerTraveler}} necesita una cesta con queso, miel y manzanas. Selecciona la cesta preparada para el viaje.',
                choices: [
                    { value: 'travel-basket', label: '🧺 Queso, miel y manzanas' },
                    { value: 'flower-basket', label: '🌼 Flores y hojas' },
                    { value: 'book-parcel', label: '📚 Libros y mapas' }
                ],
                answer: 'travel-basket', retryText: 'Elige la cesta con los tres productos para el camino.',
                completedText: 'Cesta lista. Ahora pide los productos en voz alta.'
            },
            success: { es: '¡Provisiones listas! La campana necesita una guardia bien alimentada. Inés puede enseñar a los pueblos cómo volver a reunirse.', en: 'Supplies ready! The bell needs a well-fed guard. Inés can teach both villages how to reunite.' },
            hints: hintSet(
                { es: 'Pide los productos con una fórmula amable.', en: 'Ask for the goods with a polite phrase.' },
                { es: 'Usa «quisiera» y nombra los tres productos de la cesta.', en: 'Use “quisiera” and name the basket’s three products.' },
                { es: 'Modelo: «Quisiera queso, miel y manzanas para el camino, por favor».', en: 'Model: “I would like cheese, honey, and apples for the road, please”.' }
            )
        },
        {
            id: 'npc_valle_maestra', level: 14, zone: 'Valle de las Palabras · Casa de Palabras', grammar: 'Imperativo formal para dar indicaciones', vocabulary: ['volver', 'cruce', 'siga', 'plaza'],
            npc: 'Maestra Inés', icon: '📖', color: '#77588d', pos: [20, 0, -113], voiceGender: 'female',
            objective: { es: 'Enseña por escrito una ruta de regreso para reunir a los dos pueblos antes del contrahechizo.', en: 'Write directions to reunite the two villages before the counter-spell.' },
            greeting: { es: 'La campana solo funciona si los dos pueblos se reúnen. Escribe instrucciones claras para que los viajeros vuelvan desde el Valle hasta la plaza.', en: 'The bell only works if both villages reunite. Write clear directions for travelers to return from the Valley to the plaza.' },
            accept: ['volver', 'plaza', 'puente', 'siga'],
            requirements: { all: ['para volver', 'a la plaza', 'cruce el puente', 'siga el sendero'], patterns: ['\\bcruce\\b'], minimumWords: 10 },
            responseMode: 'type',
            success: { es: '¡Los pueblos ya pueden reunirse! Una enorme nube de tinta se arremolina sobre la torre. Encuentra los tres sellos del camino y prepárate para afrontar lo que se esconde en ella.', en: 'The villages can reunite now! An enormous ink cloud swirls above the tower. Find the three trail seals and prepare to face what hides within it.' },
            hints: hintSet(
                { es: 'Empieza con «Para volver…» e indica el destino.', en: 'Start with “Para volver…” and name the destination.' },
                { es: 'Menciona el puente y el sendero de regreso.', en: 'Mention the bridge and the trail on the way back.' },
                { es: 'Modelo: «Para volver a la plaza, cruce el puente y siga el sendero».', en: 'Model: “To return to the plaza, cross the bridge and follow the trail”.' }
            )
        },
        {
            id: 'side_child_milo', level: 13, optional: true, unlockAfter: 'npc_valle_mercado', zone: 'Valle · puesto de señales', grammar: 'Invitaciones y verbos en imperativo', vocabulary: ['amigos', 'puente', 'campana', 'venir'],
            npc: 'Milo, explorador del Valle', icon: '🚩', color: '#d29d3b', pos: [38, 0, -117], voiceGender: 'male',
            objective: { es: 'Ayuda a Milo a preparar la señal de reunión e invita en voz alta a sus amigos a cruzar el puente hasta la campana.', en: 'Help Milo prepare the rally signal and invite his friends aloud to cross the bridge to the bell.' },
            greeting: { es: '¡Soy Milo, el explorador del Valle! Mis amigos están escondidos porque la nube de tinta los asustó. Vamos a preparar una señal para reunirlos; después, invítalos en español a cruzar el puente y venir a la campana.', en: 'I’m Milo, the Valley scout! My friends are hiding because the ink cloud frightened them. Let’s prepare a signal to gather them; then invite them in Spanish to cross the bridge and come to the bell.' },
            accept: ['amigos', 'puente', 'campana'],
            requirements: { all: ['amigos', 'puente', 'campana'], minimumWords: 6 },
            responseMode: 'speak',
            activity: {
                type: 'sequence', title: 'Prepara la señal de reunión',
                prompt: 'Ordena el plan para que los niños encuentren el camino seguro hasta la torre.',
                choices: [
                    { value: 'make-pennant', label: '🚩 Preparar el banderín' },
                    { value: 'mark-bridge', label: '🌉 Marcar el puente seguro' },
                    { value: 'ring-bell', label: '🔔 Tocar la campana de reunión' },
                    { value: 'hide', label: '🙈 Esconder la señal' }
                ],
                sequence: ['make-pennant', 'mark-bridge', 'ring-bell'],
                retryText: 'Primero prepara una señal visible, marca el camino y luego toca la campana.',
                completedText: '¡La señal ya está lista! Ahora llama a sus amigos en voz alta.'
            },
            success: { es: '¡Te han oído! Mis amigos vienen por el puente. Nos uniremos a Nico para proteger la campana y ayudar a todos en el contrahechizo.', en: 'They heard you! My friends are coming across the bridge. We’ll join Nico to protect the bell and help everyone with the counter-spell.' },
            hints: hintSet(
                { es: 'Empieza llamando a tus amigos y menciona por dónde deben venir.', en: 'Start by calling your friends and say which way they should come.' },
                { es: 'Usa «vengan», «puente» y «campana».', en: 'Use “come,” “bridge,” and “bell.”' },
                { es: 'Modelo: «Amigos, vengan por el puente; la campana nos espera».', en: 'Model: “Friends, come across the bridge; the bell is waiting for us.”' }
            )
        },
        {
            id: 'side_campana_valle', level: 15, optional: true, unlockAfter: 'npc_valle_mercado', zone: 'Recado · mercado → torre de la campana', grammar: 'Presente y finalidad con «para»', vocabulary: ['cesta', 'mercado', 'campana', 'guardia'],
            npc: 'Campanero Nico', icon: '🔔', color: '#b47642', pos: [13, 0, -131], voiceGender: 'male',
            objective: { es: 'Recoge las provisiones del mercado y llévalas a Nico para alimentar a la guardia de la campana.', en: 'Pick up the market provisions and bring them to Nico to feed the bell watch.' },
            greeting: { es: 'La tormenta de tinta se acerca a la torre y mis campaneros llevan horas de guardia. ¡La cesta de provisiones quedó en el mercado! Tráela para que podamos tocar la campana juntos.', en: 'The ink storm is nearing the tower and my bell keepers have been on watch for hours. The provision basket is at the market! Bring it here so we can ring the bell together.' },
            requiredDiscovery: 'valle-cesta',
            requiredDiscoveryHint: 'Busca la cesta en el mercado del Valle y vuelve con Nico a la torre.',
            accept: ['cesta', 'mercado', 'campana', 'traigo'],
            requirements: { all: ['traigo la cesta', 'del mercado', 'para la campana'], minimumWords: 8 },
            responseMode: 'speak',
            activity: {
                type: 'sequence', title: 'Prepara la guardia de la campana',
                prompt: 'Ordena el recado y la defensa del pueblo.',
                choices: [
                    { value: 'collect-basket', label: '🧺 Recoger la cesta en el mercado' },
                    { value: 'return-tower', label: '🏃 Llevarla a la torre' },
                    { value: 'feed-watch', label: '🍎 Dar provisiones a la guardia' },
                    { value: 'ring-bell', label: '🔔 Hacer sonar la campana' }
                ],
                sequence: ['collect-basket', 'return-tower', 'feed-watch', 'ring-bell'],
                retryText: 'Primero hay que recoger la cesta; piensa qué pasos siguen antes de tocar la campana.',
                completedText: '¡La guardia está lista! Di en voz alta para qué llevaste la cesta.'
            },
            success: { es: '¡Campana preparada! Cuando suene, los dos pueblos unirán sus voces contra la tormenta.', en: 'Bell prepared! When it rings, both villages will unite their voices against the storm.' },
            hints: hintSet(
                { es: 'Explica de dónde traes la cesta y para qué sirve.', en: 'Say where you bring the basket from and what it is for.' },
                { es: 'Empieza con «Traigo la cesta del mercado…».', en: 'Start with “I bring the basket from the market…”' },
                { es: 'Modelo: «Traigo la cesta del mercado para la campana».', en: 'Model: “I bring the basket from the market for the bell.”' }
            )
        },
        ...STORY_ESCALATION_QUESTS,
        {
            id: 'npc_borradora_final', level: 30, zone: 'Plaza · entrada norte', grammar: 'Presente + futuro y conjunciones', vocabulary: ['palabras', 'unen', 'pueblos', 'borrar'],
            npc: 'La Gran Borradora', icon: '🌀', color: '#665287', pos: [18, 0, -139], voiceGender: 'female',
            objective: { es: 'Reúne los tres sellos del sendero, el puente y la campana, y activa el contrahechizo frente a la entrada de Plaza.', en: 'Gather the three trail, bridge, and bell seals, then activate the counter-spell at Plaza’s entrance.' },
            greeting: { es: '¡Has llegado tarde! La Borradora ya está en las puertas de Plaza. Si reuniste los tres sellos y la esquirla protectora, toca la campana y di una frase que mantenga unidos a los pueblos.', en: 'You are too late! The Eraser is already at Plaza’s gate. If you gathered the three seals and the protective shard, ring the bell and say a phrase that keeps the villages united.' },
            requiredDiscoveries: ['valle-sendero', 'valle-puente', 'valle-campana', 'plaza-seal-shard'],
            requiredDiscoveryHint: 'Reúne los sellos del sendero, el puente y la campana, además de la esquirla protectora de Plaza.',
            accept: ['palabras', 'unen', 'pueblos'],
            requirements: { all: ['palabras', 'unen', 'pueblos'], minimumWords: 9 },
            responseMode: 'type',
            activity: {
                type: 'sequence', title: 'Activa el contrahechizo',
                prompt: 'La Borradora está en la entrada de Plaza. El contrahechizo solo funciona si preparas juntos a los dos pueblos.',
                choices: [
                    { value: 'ring-bell', label: '🔔 Hacer sonar la campana' },
                    { value: 'gather-villages', label: '🤝 Reunir las voces de los dos pueblos' },
                    { value: 'speak-spell', label: '✨ Decir la frase protectora' }
                ],
                sequence: ['ring-bell', 'gather-villages', 'speak-spell'],
                retryText: 'Primero la campana debe convocar a los pueblos; después unirán sus voces.',
                completedText: '¡El contrahechizo está listo! Escribe la frase que la Borradora no puede borrar.'
            },
            success: { es: '¡Las voces se unen! La Gran Borradora se deshace en una nube de signos de puntuación y los nombres vuelven a todos los letreros. ¡Has salvado los pueblos!', en: 'The voices unite! The Great Eraser breaks apart into a cloud of punctuation, and the names return to every sign. You saved the villages!' },
            hints: hintSet(
                { es: 'Nombra lo que une a la gente y a quiénes protege.', en: 'Name what unites people and whom it protects.' },
                { es: 'Incluye las palabras «palabras», «unen» y «pueblos».', en: 'Include the words “words”, “unite”, and “villages”.' },
                { es: 'Modelo: «Las palabras unen a los pueblos y juntos no podrán borrarnos jamás».', en: 'Model: “Words unite the villages, and together we can never be erased.”' }
            )
        }
    ]
};

export function loadContent() {
    try {
        const saved = localStorage.getItem('plazaContent');
        if (saved) {
            const parsed = JSON.parse(saved);
            if (parsed?.courseVersion === DEFAULT_CONTENT.courseVersion && Array.isArray(parsed.quests)) return parsed;
            // Migrate the original three-quest course while retaining instructor-added custom quests.
            const builtInIds = new Set(DEFAULT_CONTENT.quests.map(quest => quest.id));
            const customQuests = Array.isArray(parsed?.quests) ? parsed.quests.filter(quest => !builtInIds.has(quest.id)) : [];
            const migrated = { ...structuredClone(DEFAULT_CONTENT), ...parsed, courseVersion: DEFAULT_CONTENT.courseVersion, quests: [...structuredClone(DEFAULT_CONTENT.quests), ...customQuests] };
            localStorage.setItem('plazaContent', JSON.stringify(migrated));
            return migrated;
        }
    } catch (e) {
        console.warn('Bad saved content', e);
    }
    return structuredClone(DEFAULT_CONTENT);
}

export function saveContent(content) {
    localStorage.setItem('plazaContent', JSON.stringify({ ...content, courseVersion: DEFAULT_CONTENT.courseVersion }));
}

const ENGLISH_WORDS = ['the', 'i', 'want', 'please', 'where', 'is', 'hello', 'bread', 'thanks', 'you', 'what', 'dog', 'red', 'blue', 'book', 'yesterday', 'bridge', 'apple'];

function normalizeSpanish(text) {
    return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ').trim();
}

function includesPhrase(text, phrase) {
    const normalizedPhrase = normalizeSpanish(phrase);
    return normalizedPhrase ? ` ${text} `.includes(` ${normalizedPhrase} `) : false;
}

// Returns 'ok' | 'english' | 'miss'
export function checkSpanish(text, accept) {
    const normalized = normalizeSpanish(text);
    const words = normalized.split(/\s+/).filter(Boolean);
    const englishCount = words.filter(word => ENGLISH_WORDS.includes(word)).length;
    if (words.length && englishCount / words.length > 0.4) return 'english';
    const lower = String(text).toLowerCase();
    return accept.some(keyword => includesPhrase(normalized, keyword) || lower.includes(keyword.toLowerCase())) ? 'ok' : 'miss';
}

const ANSWER_STOP_WORDS = new Set([
    'a', 'al', 'con', 'cuando', 'de', 'del', 'despues', 'el', 'ella', 'ellos', 'en', 'es',
    'la', 'las', 'lo', 'los', 'me', 'mi', 'mis', 'muy', 'para', 'por', 'que', 'se', 'su',
    'sus', 'un', 'una', 'unos', 'unas', 'y', 'ya', 'yo'
]);

const ANSWER_SYNONYM_GROUPS = [
    ['encontrar', 'encontre', 'encuentro', 'encuentra', 'encontramos', 'encontraste', 'encontro', 'hallar', 'halle', 'hallo', 'recuperar', 'recupere', 'recupero', 'recoger', 'recogi', 'recojo', 'localizar', 'localice', 'localizo'],
    ['tener', 'tengo', 'tienes', 'tiene', 'tenemos', 'tienen', 'tenia'],
    ['traer', 'traigo', 'trae', 'traemos', 'traje', 'llevar', 'llevo', 'lleva', 'llevas', 'llevamos'], 
    ['estar', 'esta', 'estan', 'estaba', 'quedar', 'queda', 'quedo', 'ubicar', 'ubicado', 'ubicada', 'situado', 'situada', 'encontrarse', 'cerca', 'junto', 'alrededor', 'lado', 'adyacente', 'pegado'],
    ['puesto', 'guardia', 'caseta', 'garita', 'vigilancia', 'control'],
    ['recomendar', 'recomiendo', 'recomienda', 'recomiendas', 'recomiendame', 'sugerir', 'sugiero', 'sugiere', 'sugieres', 'aconsejar', 'aconsejo', 'aconseja', 'proponer', 'propongo', 'propone'],
    ['querer', 'quiero', 'quisiera', 'gustar', 'gustaria', 'desear', 'deseo', 'pedir', 'pido', 'pediria'],
    ['proteger', 'protege', 'protegen', 'proteja', 'protejamos', 'cuidar', 'cuida', 'cuidan', 'resguardar', 'resguarda'],
    ['unir', 'unen', 'une', 'unimos', 'juntar', 'juntan', 'junta', 'reunir', 'reunen', 'reune', 'conectar', 'conectan', 'conecta'],
    ['decir', 'digo', 'dice', 'decimos', 'indicar', 'indica', 'indico', 'senalar', 'senala', 'apuntar', 'apunta'],
    ['revelar', 'revelo', 'revela', 'revelas', 'revelan', 'descubrir', 'descubro', 'descubre', 'descubres', 'mostrar', 'muestra', 'destapar', 'destapa', 'aclarar', 'aclara', 'sacar'], 
    ['emocionante', 'apasionante', 'interesante', 'divertido', 'entretenido'],
    ['biblioteca', 'libreria', 'estante', 'estantes', 'estanteria', 'estanterias', 'fondo', 'atras'],
    ['pan', 'barra', 'hogaza', 'bollo'],
    ['pagina', 'hoja', 'pergamino', 'fragmento', 'papel'],
    ['estacion', 'parada', 'terminal', 'autobus', 'bus'],
    ['bocadillo', 'sandwich', 'emparedado', 'comida', 'almuerzo', 'merienda', 'provisiones'],
    ['libro', 'novela', 'cuento', 'historia', 'aventura'],
    ['pelota', 'balon', 'bola'],
    ['sendero', 'camino', 'ruta', 'recorrido', 'trayecto'],
    ['sello', 'marca', 'simbolo', 'insignia'],
    ['flor', 'flores', 'polen', 'planta'],
    ['manzana', 'manzanas', 'fruta', 'frutas', 'cosecha'],
    ['cesta', 'canasta', 'cesta de provisiones', 'bolsa']
];
const ANSWER_SYNONYMS = new Map();
for (const group of ANSWER_SYNONYM_GROUPS) {
    const key = group[0];
    for (const word of group) ANSWER_SYNONYMS.set(word, key);
}

function answerConceptKey(word) {
    if (ANSWER_SYNONYMS.has(word)) return ANSWER_SYNONYMS.get(word);
    if (word.length > 6 && word.endsWith('es')) return word.slice(0, -2);
    if (word.length > 4 && word.endsWith('s')) return word.slice(0, -1);
    return word;
}

function matchesFlexibleQuestAnswer(normalized, quest) {
    const words = normalized.split(/\s+/).filter(Boolean);
    if (words.length < 3 || words.some(word => ['no', 'nunca', 'jamas', 'not', 'never'].includes(word))) return false;

    const requirements = quest.requirements || {};
    const phrases = [...(quest.accept || [])];
    for (const phrase of requirements.all || []) phrases.push(...(Array.isArray(phrase) ? phrase : [phrase]));
    for (const group of requirements.any || []) phrases.push(...group);
    const concepts = new Set(phrases.flatMap(phrase => normalizeSpanish(phrase).split(/\s+/))
        .filter(word => word.length >= 3 && !ANSWER_STOP_WORDS.has(word))
        .map(answerConceptKey));
    if (concepts.size < 2) return false;

    const answerConcepts = new Set(words.map(answerConceptKey));
    const questContext = normalizeSpanish([quest.id, quest.objective?.es, ...phrases].join(' '));
    const isCollectibleQuest = /\b(pagina|pergamino|pelota|frasco|medallon|fragmento|mapa|objeto|llave)\b/.test(questContext);
    if (isCollectibleQuest && concepts.has('encontrar')
        && (answerConcepts.has('tener') || answerConcepts.has('traer'))) {
        answerConcepts.add('encontrar');
    }
    const matched = [...concepts].filter(concept => answerConcepts.has(concept)).length;
    const needed = concepts.size >= 14 ? 3 : 2;
    return matched >= needed;
}

export function checkQuestAnswer(text, quest) {
    const normalized = normalizeSpanish(text);
    if (quest.answerAlternatives?.some(answer => normalized === normalizeSpanish(answer))) return 'ok';
    const languageResult = checkSpanish(text, quest.accept || []);
    if (languageResult === 'english') return languageResult;
    const words = normalized.split(/\s+/).filter(Boolean);
    const hasNegation = words.some(word => ['no', 'nunca', 'jamas', 'not', 'never'].includes(word));
    if (hasNegation) return 'miss';

    const flexibleMatch = matchesFlexibleQuestAnswer(normalized, quest);
    if (quest.optional) {
        if (flexibleMatch || (languageResult === 'ok' && words.length >= 3)) return 'ok';
        return 'miss';
    }
    if (languageResult !== 'ok' && !flexibleMatch) return languageResult;

    const requirements = quest.requirements;
    const meetsStrictRequirements = !requirements
        || (!requirements.minimumWords || words.length >= requirements.minimumWords)
            && !(requirements.all || []).some(phrase => !(Array.isArray(phrase)
                ? phrase.some(option => includesPhrase(normalized, option))
                : includesPhrase(normalized, phrase)))
            && !(requirements.any || []).some(group => !group.some(phrase => includesPhrase(normalized, phrase)))
            && !(requirements.patterns || []).some(pattern => !new RegExp(pattern, 'i').test(text));
    if (meetsStrictRequirements || flexibleMatch) return 'ok';
    return 'miss';
}

function oneSpeechEditApart(left, right) {
    if (left === right) return true;
    if (Math.min(left.length, right.length) < 4 || Math.abs(left.length - right.length) > 1) return false;
    let index = 0;
    while (index < Math.min(left.length, right.length) && left[index] === right[index]) index++;
    if (left.length === right.length) {
        if (left.slice(index + 1) === right.slice(index + 1)) return true;
        return left[index] === right[index + 1]
            && left[index + 1] === right[index]
            && left.slice(index + 2) === right.slice(index + 2);
    }
    const longer = left.length > right.length ? left : right;
    const shorter = left.length > right.length ? right : left;
    return longer.slice(index + 1) === shorter.slice(index);
}

function speechPhraseMatches(words, phrase) {
    const optionalWords = new Set(['a', 'al', 'de', 'el', 'la', 'un', 'una']);
    const expectedWords = normalizeSpanish(phrase).split(/\s+/).filter(Boolean);
    let cursor = 0;
    for (const expected of expectedWords) {
        let match = -1;
        for (let index = cursor; index < Math.min(words.length, cursor + 4); index++) {
            if (oneSpeechEditApart(words[index], expected)) {
                match = index;
                break;
            }
        }
        if (match < 0) {
            if (optionalWords.has(expected)) continue;
            return false;
        }
        cursor = match + 1;
    }
    return expectedWords.length > 0;
}

// Spoken answers tolerate small recognition errors, while typed answers keep the exact course check.
export function checkSpokenQuestAnswer(text, quest) {
    const strictResult = checkQuestAnswer(text, quest);
    if (strictResult !== 'miss') return strictResult;

    const normalized = normalizeSpanish(text);
    if (matchesFlexibleQuestAnswer(normalized, quest)) return 'ok';
    const words = normalized.split(/\s+/).filter(Boolean);
    if (!words.length || !(quest.accept || []).some(phrase => speechPhraseMatches(words, phrase))) return 'miss';
    const requirements = quest.requirements;
    if (!requirements) return 'ok';
    if (requirements.minimumWords && words.length < Math.max(2, requirements.minimumWords - 2)) return 'miss';
    if (requirements.all?.some(phrase => !speechPhraseMatches(words, phrase))) return 'miss';
    if (requirements.any?.some(group => !group.some(phrase => speechPhraseMatches(words, phrase)))) return 'miss';
    if (requirements.patterns?.some(pattern => !new RegExp(pattern, 'i').test(text))) return 'miss';
    return 'ok';
}

const COMMON_ENGLISH_CHAT_WORDS = new Set([
    ...ENGLISH_WORDS,
    'an', 'and', 'are', 'at', 'be', 'can', 'come', 'did', 'do', 'for', 'friend',
    'from', 'good', 'have', 'help', 'here', 'hey', 'hi', 'how', 'i\'m', 'in', 'it', 'like', 'little', 'love',
    'my', 'need', 'nice', 'not', 'of', 'on', 'or', 'our', 'thank', 'that', 'this',
    'to', 'we', 'with', 'yes', 'there', 'they', 'was', 'we\'re', 'what', 'when',
    'who', 'will', 'would', 'your', 'cool', 'great', 'awesome', 'okay', 'ok'
]);

// Lightweight practice-room language guard, not a translation or grammar model.
export function isSpanishText(text) {
    const words = normalizeSpanish(text).split(/\s+/).filter(Boolean);
    if (!words.length) return false;
    const englishCount = words.filter(word => COMMON_ENGLISH_CHAT_WORDS.has(word)).length;
    return englishCount / words.length < 0.35;
}
