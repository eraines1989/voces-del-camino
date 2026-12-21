// Browser entry point for Plaza Español.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createWorld } from './rosie/roseblox.js';
import { loadContent, saveContent, checkQuestAnswer, checkSpokenQuestAnswer, isSpanishText, DEFAULT_CONTENT, WORD_DISCOVERIES } from './content.js';
import { buildTown } from './town.js';
import { connect } from './net.js';
import { createAvatarModel, createNpcAvatarModel, NPC_AVATAR_PRESETS, applyAvatarCustomization, savePlayerSettings } from './avatar.js';

const $ = id => document.getElementById(id);
let content = loadContent();
let showTranslation = false;
const done = new Set();
const WELCOME_STORAGE_KEY = 'plazaWelcomeSeenMandatoryPrologue';
const CHAT_RADIUS = 12;
const FULL_PROLOGUE_SCENE_MS = 20000;
const FULL_PROLOGUE_SCENES = [
    {
        image: 'assets/festival-before-ink.webp',
        alt: 'Plaza y Valle celebran juntos mientras una pequeña nube oscura aparece en el horizonte.',
        title: 'La fiesta de las palabras',
        es: 'Hace generaciones, Plaza y Valle estaban unidos por un sendero y por la campana de su torre. Cada año, las familias cruzaban el puente para compartir cuentos, mapas y canciones en el Festival de las Palabras.',
        en: 'For generations, Plaza and Valley were joined by a trail and the bell in their tower. Every year, families crossed the bridge to share stories, maps, and songs at the Festival of Words.'
    },
    {
        image: 'assets/ink-storm-first-arrival.webp',
        alt: 'Una tormenta de tinta cubre lentamente el cielo de ambos pueblos; no se ve ninguna criatura.',
        title: 'La tormenta de tinta',
        es: 'Anoche, un frente de nubes de tinta apareció sobre el valle. Al amanecer, los nombres empezaron a desaparecer de las señales y los mapas. Nadie ha visto quién está en el centro de la tormenta.',
        en: 'Last night, a bank of ink-dark clouds appeared over the valley. By dawn, names had begun disappearing from signs and maps. No one has seen what lies at the storm’s center.'
    },
    {
        image: 'assets/prologue-erased-signs-scene.webp',
        videoPaths: ['assets/video/prologue-erased-signs.mp4'],
        alt: 'El personaje principal examina señales y un mapa cuyos nombres fueron borrados.',
        title: 'Un pueblo que pierde sus nombres',
        es: 'Los vecinos ya no podían leer los letreros ni reconocer algunas rutas. Los viajeros se perdían; pronto, sin nombres que los recordaran, los pueblos mismos podrían desaparecer del mapa.',
        en: 'Villagers could no longer read the signs or recognize some routes. Travelers got lost; soon, without names to remember them, the villages themselves could disappear from the map.'
    },
    {
        image: 'assets/prologue-library-legend-scene.webp',
        alt: 'Inés muestra al personaje principal una leyenda iluminada dentro de la biblioteca.',
        title: 'La última leyenda',
        es: 'Inés, la bibliotecaria, encontró una leyenda que resistió la tinta. Dice que la vieja campana puede detener la amenaza, pero solo si las palabras perdidas y las voces de ambos pueblos se unen.',
        en: 'Inés, the librarian, found a legend that survived the ink. It says the old bell can stop the threat, but only if the lost words and the voices of both villages unite.'
    },
    {
        image: 'assets/ink-storm-crossing-bridge.webp',
        alt: 'Los vecinos observan cómo la tormenta de tinta se extiende sobre el puente.',
        title: 'Tres sellos por recuperar',
        es: 'La leyenda señala tres sellos: el sendero, el puente y la campana. Cada recuerdo que recuperas parece ensanchar la tormenta. Explora el camino, escucha a los vecinos y ayuda a ambos pueblos.',
        en: 'The legend points to three seals: the trail, the bridge, and the bell. Each memory you recover seems to widen the storm. Explore, listen to the villagers, and help both towns.'
    },
    {
        image: 'assets/ink-storm-at-bell.webp',
        alt: 'Los vecinos se reúnen junto a la campana bajo una enorme tormenta de tinta, sin que se vea quién la guía.',
        title: 'La aventura comienza contigo',
        es: 'Ahora la nube cubre la torre y ambos pueblos. Nadie ha logrado ver qué se esconde en su centro. Guía a Plaza y Valle hasta la campana, reúne los tres sellos y pronuncia el contrahechizo. Tu aventura empieza ahora.',
        en: 'Now the cloud covers the tower and both villages. No one has managed to see what hides at its center. Guide Plaza and Valley to the bell, gather the three seals, and speak the counter-spell. Your adventure begins now.'
    }
];
const FULL_EPILOGUE_SCENE_MS = 20000;
const FULL_EPILOGUE_SCENES = [
    {
        image: 'assets/epilogue-bell-counterspell.webp',
        videoPaths: ['assets/video/epilogue-bell-counterspell.mp4'],
        alt: 'La campana resuena y deshace la tormenta de tinta sobre los pueblos.',
        title: 'La última campanada',
        es: 'La campana resonó por encima de la torre. Sus ondas doradas atravesaron la nube y deshicieron la tinta en puntos, comas y tildes de luz. Al fin, la Gran Borradora ya no pudo borrar ni una sola palabra.',
        en: 'The bell rang out above the tower. Golden waves swept through the cloud, breaking the ink into glowing dots, commas, and accents. At last, the Great Eraser could not erase another word.'
    },
    {
        image: 'assets/epilogue-names-restored.webp',
        alt: 'Los nombres regresan a los mapas y los vecinos vuelven a cruzar el puente.',
        title: 'Los nombres vuelven a casa',
        es: 'Una a una, las palabras regresaron a los letreros, los mapas y los recuerdos de los vecinos. La Plaza y el Valle volvieron a reconocerse; el puente, antes amenazado por la tormenta, se llenó de familias que corrían a abrazarse.',
        en: 'One by one, words returned to signs, maps, and the villagers’ memories. Plaza and Valley recognized each other again; the bridge, once threatened by the storm, filled with families hurrying to embrace.'
    },
    {
        image: 'assets/epilogue-library-memories.webp',
        alt: 'Inés y los niños leen un libro mientras vuelven los recuerdos de los pueblos.',
        title: 'La memoria recuperada',
        es: 'En la biblioteca, Inés abrió el gran libro de historias. Los niños reconocieron los mapas, las canciones y los cuentos que creían haber perdido. Cada recuerdo recuperado encendió una nueva página: la tinta había borrado palabras, pero no el cariño con que se contaban.',
        en: 'In the library, Inés opened the great storybook. The children recognized maps, songs, and tales they thought they had lost. Each recovered memory lit a new page: the ink had erased words, but not the love with which they were shared.'
    },
    {
        image: 'assets/epilogue-bridge-reconnected.webp',
        alt: 'Familias y comerciantes vuelven a cruzar el puente entre Plaza y Valle.',
        title: 'El puente vuelve a unir',
        es: 'Al día siguiente, volvieron los saludos, los mercados y los viajes entre pueblos. Panaderas, mercaderes y familias cruzaron el río como antes; esta vez, llevando también historias de cómo ambos lados se habían ayudado para salvarse.',
        en: 'The next day brought greetings, markets, and journeys between the villages again. Bakers, merchants, and families crossed the river as before, now carrying stories of how both sides had helped save each other.'
    },
    {
        image: 'assets/plaza-epilogue-restored-villages.webp',
        alt: 'Los pueblos celebran juntos el Festival de las Palabras bajo la campana.',
        title: 'El Festival de las Palabras',
        es: 'Cuando cayó la tarde, Plaza y Valle celebraron juntos el festival que la tormenta había interrumpido. La campana marcó el ritmo de las canciones y, en medio de la plaza, quien había llegado como viajero fue recibido como parte de la historia de ambos pueblos.',
        en: 'As evening fell, Plaza and Valley celebrated together the festival the storm had interrupted. The bell kept time for the songs, and the traveler who had arrived from afar was welcomed into both villages’ story.'
    },
    {
        image: 'assets/epilogue-new-dawn-path.webp',
        alt: 'Al amanecer, el viajero se despide de Plaza y Valle mientras el camino continúa hacia las colinas.',
        title: 'Un futuro escrito juntos',
        es: 'Al amanecer, el camino siguió abierto y los pueblos quedaron unidos. Nadie olvidó la frase que los salvó: «Las palabras unen a los pueblos». Y cada vez que la campana sonaba, recordaban que las aventuras nuevas también empiezan cuando alguien escucha, ayuda y comparte su voz.',
        en: 'At sunrise, the road remained open and the villages stayed united. No one forgot the words that saved them: “Words unite the villages.” Whenever the bell rang, they remembered that new adventures begin when someone listens, helps, and shares their voice.'
    }
];
let fullPrologueTimer = null;
let fullPrologueSceneIndex = -1;
let fullEpilogueTimer = null;
let fullEpilogueSceneIndex = -1;
let epilogueUnlocked = false;
let epilogueAutoPlayed = false;
let epilogueTimer = null;
const fullPrologueClipAvailability = new Map();
const NPC_INTERACTION_RADIUS = 3.1;
const NPC_WANDER_RADIUS = 1.8;
const WORD_INTERACTION_RADIUS = 2.6;
const VOCAB_STORAGE_KEY = 'plazaVocabulary';
const STORY_PRESSURE_STAGES = [
    { label: 'Una sombra sobre el Valle', alert: 'Una mancha de nubes oscuras aparece sobre el Valle, muy lejos de los pueblos.' },
    { label: 'La tormenta se ensancha', alert: 'Cada recuerdo recuperado parece agitar la nube; sus bordes se extienden sobre el Valle.' },
    { label: 'El puente bajo la sombra', alert: 'La tormenta de tinta ya cubre el puente y parece reaccionar a cada palabra recuperada.' },
    { label: 'Ambos pueblos oscurecen', alert: 'Las nubes de tinta se extienden sobre Plaza y Valle; la tormenta parece enfurecerse con cada recuerdo.' },
    { label: 'La nube cubre la ruta', alert: 'La sombra ocupa casi todo el camino y las luces de los pueblos apenas atraviesan las nubes.' },
    { label: 'Algo se mueve en la tormenta', alert: 'Un destello se mueve muy dentro de la nube sobre Plaza. Aún no se distingue qué la guía.' }
];

function loadDiscoveredWords() {
    const validIds = new Set(WORD_DISCOVERIES.map(item => item.id));
    try {
        const saved = JSON.parse(localStorage.getItem(VOCAB_STORAGE_KEY) || '[]');
        return new Set(Array.isArray(saved) ? saved.filter(id => validIds.has(id)) : []);
    } catch {
        return new Set();
    }
}

const discoveredWords = loadDiscoveredWords();
const WORD_FINDERS_STORAGE_KEY = 'plazaVocabularyFoundBy';
function loadWordFinders() {
    const validIds = new Set(WORD_DISCOVERIES.map(item => item.id));
    try {
        const saved = JSON.parse(localStorage.getItem(WORD_FINDERS_STORAGE_KEY) || '{}');
        return new Map(Object.entries(saved).filter(([wordId, name]) => validIds.has(wordId) && typeof name === 'string').map(([wordId, name]) => [wordId, name.slice(0, 40)]));
    } catch {
        return new Map();
    }
}
const wordFoundBy = loadWordFinders();
const JOURNAL_STORAGE_KEY = 'plazaLearnerJournal';
function loadJournalEntries() {
    try {
        const saved = JSON.parse(localStorage.getItem(JOURNAL_STORAGE_KEY) || '[]');
        if (!Array.isArray(saved)) return [];
        return saved.filter(entry => entry && typeof entry.id === 'string' && typeof entry.npc === 'string')
            .slice(0, 80)
            .map(entry => ({
                id: entry.id.slice(0, 100),
                questId: String(entry.questId || '').slice(0, 100),
                npc: entry.npc.slice(0, 80),
                icon: String(entry.icon || '💬').slice(0, 8),
                level: Number.isFinite(entry.level) ? entry.level : 0,
                grammar: String(entry.grammar || 'conversación').slice(0, 240),
                startedAt: Number(entry.startedAt) || Date.now(),
                updatedAt: Number(entry.updatedAt) || Date.now(),
                outcome: String(entry.outcome || 'Práctica guardada').slice(0, 100),
                completed: Boolean(entry.completed),
                replies: Array.isArray(entry.replies) ? entry.replies.filter(text => typeof text === 'string').map(text => text.slice(0, 200)).slice(0, 100) : [],
                hints: Array.isArray(entry.hints) ? entry.hints.filter(hint => hint && typeof hint.es === 'string').map(hint => ({ es: hint.es.slice(0, 500), en: String(hint.en || '').slice(0, 500) })).slice(0, 50) : [],
                transcript: Array.isArray(entry.transcript) ? entry.transcript.filter(line => line && typeof line.es === 'string').map(line => ({
                    type: String(line.type || 'villager').slice(0, 30),
                    speaker: String(line.speaker || '').slice(0, 80),
                    es: line.es.slice(0, 500),
                    en: String(line.en || '').slice(0, 500)
                })).slice(0, 300) : []
            }));
    } catch {
        return [];
    }
}
const journalEntries = loadJournalEntries();
let reviewedJournalEntry = null;
let journalAudioPlaying = false;
let wordbookTranslationsVisible = false;
let questListExpanded = false;
let discoveryMarkers = [];
let discoveryProps = new Map();
let nearDiscovery = null;
let eraserStorm = null;
let inkScars = [];
let storyPressureStage = -1;

function turnNpcToward(npc, dx, dz) {
    const handle = npc?.handle;
    if (!handle || handle.removed || dx * dx + dz * dz < 1e-8) return false;
    handle.faceDirection?.([dx, 0, dz]);
    return true;
}

// ---------- Renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
$('game-container').appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color('#9fd0f0');
scene.fog = new THREE.Fog('#cfe6f0', 42, 185);
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 300);
window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});
scene.add(new THREE.HemisphereLight('#fff6e0', '#806040', 1.2));
const sun = new THREE.DirectionalLight('#fff0d0', 2);
sun.position.set(15, 25, 10);
sun.castShadow = true;
sun.shadow.camera.left = sun.shadow.camera.bottom = -30;
sun.shadow.camera.right = sun.shadow.camera.top = 30;
scene.add(sun);

const texLoader = new THREE.TextureLoader();
texLoader.loadAsync('assets/plaza-sky.webp').then(tex => {
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    scene.background = tex;
}).catch(() => {});

let world = null;

function makePropMesh(parent, geometry, material, position) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
}

function makeWordProp(item) {
    const group = new THREE.Group();
    group.position.set(item.pos[0], 0, item.pos[2]);
    const material = color => new THREE.MeshStandardMaterial({ color, roughness: 0.82, flatShading: true });

    if (item.type === 'page') {
        const parchment = material('#e5d3a8');
        const darkInk = material('#76564d');
        const sheet = makePropMesh(group, new THREE.BoxGeometry(0.88, 0.07, 0.62), parchment, [0, 0.11, 0]);
        sheet.rotation.y = -0.18;
        makePropMesh(group, new THREE.BoxGeometry(0.3, 0.075, 0.26), parchment, [-0.34, 0.12, -0.23]);
        makePropMesh(group, new THREE.BoxGeometry(0.32, 0.025, 0.035), darkInk, [0.02, 0.16, -0.07]);
        makePropMesh(group, new THREE.BoxGeometry(0.42, 0.025, 0.035), darkInk, [0.03, 0.16, 0.02]);
        makePropMesh(group, new THREE.BoxGeometry(0.26, 0.025, 0.035), darkInk, [-0.01, 0.16, 0.11]);
        const inkSeal = makePropMesh(group, new THREE.TorusGeometry(0.13, 0.025, 6, 18), material('#b45142'), [0.26, 0.17, 0.02]);
        inkSeal.rotation.x = Math.PI / 2;
    } else if (item.type === 'vial') {
        const glass = new THREE.MeshStandardMaterial({ color: '#a7d5c4', roughness: 0.22, metalness: 0.05, transparent: true, opacity: 0.76 });
        const ink = material('#375c88');
        const cork = material('#9b6845');
        makePropMesh(group, new THREE.CylinderGeometry(0.24, 0.29, 0.66, 12), glass, [0, 0.48, 0]);
        makePropMesh(group, new THREE.CylinderGeometry(0.19, 0.22, 0.32, 12), ink, [0, 0.35, 0]);
        makePropMesh(group, new THREE.CylinderGeometry(0.12, 0.14, 0.2, 10), glass, [0, 0.91, 0]);
        makePropMesh(group, new THREE.CylinderGeometry(0.13, 0.13, 0.15, 8), cork, [0, 1.08, 0]);
        makePropMesh(group, new THREE.TorusGeometry(0.25, 0.035, 6, 14), material('#e7d6a8'), [0, 0.47, 0]);
    } else if (item.type === 'medallion') {
        const brass = material('#c89b45');
        const darkBrass = material('#795c32');
        makePropMesh(group, new THREE.CylinderGeometry(0.48, 0.48, 0.12, 24), brass, [0, 0.23, 0]);
        const rim = makePropMesh(group, new THREE.TorusGeometry(0.36, 0.045, 8, 24), darkBrass, [0, 0.31, 0]);
        rim.rotation.x = Math.PI / 2;
        makePropMesh(group, new THREE.SphereGeometry(0.13, 12, 8), darkBrass, [0, 0.34, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.06, 0.025, 0.42), darkBrass, [0, 0.34, 0]);
    } else if (item.type === 'lantern') {
        const wood = material('#765338');
        const bronze = material('#b9874d');
        const glow = new THREE.MeshStandardMaterial({ color: '#f2bd62', emissive: '#c56b1d', emissiveIntensity: 0.75, roughness: 0.4 });
        makePropMesh(group, new THREE.CylinderGeometry(0.08, 0.1, 1.25, 8), wood, [0, 0.63, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.52, 0.58, 0.42), glow, [0, 1.45, 0]);
        for (const x of [-0.3, 0.3]) makePropMesh(group, new THREE.BoxGeometry(0.07, 0.82, 0.08), bronze, [x, 1.45, 0]);
        makePropMesh(group, new THREE.ConeGeometry(0.38, 0.24, 6), wood, [0, 1.87, 0]);
        makePropMesh(group, new THREE.TorusGeometry(0.22, 0.04, 6, 16), bronze, [0, 1.12, 0]);
    } else if (item.type === 'clapper') {
        const iron = material('#53575b');
        const bronze = material('#b68b4c');
        makePropMesh(group, new THREE.CylinderGeometry(0.045, 0.055, 0.78, 8), iron, [0, 0.52, 0]);
        makePropMesh(group, new THREE.SphereGeometry(0.22, 12, 10), bronze, [0, 0.13, 0]);
        makePropMesh(group, new THREE.TorusGeometry(0.12, 0.035, 6, 14), iron, [0, 0.95, 0]);
    } else if (item.type === 'pennant') {
        const pole = material('#775338');
        const cloth = material('#c64d43');
        makePropMesh(group, new THREE.CylinderGeometry(0.055, 0.075, 2.05, 8), pole, [-0.25, 1.02, 0]);
        const shape = new THREE.Shape();
        shape.moveTo(0, 0);
        shape.lineTo(0.95, 0.34);
        shape.lineTo(0, 0.72);
        shape.closePath();
        const flag = new THREE.Mesh(new THREE.ShapeGeometry(shape), cloth);
        flag.position.set(-0.2, 1.45, 0.04);
        flag.castShadow = true;
        flag.material.side = THREE.DoubleSide;
        group.add(flag);
    } else if (item.type === 'hinge') {
        const iron = material('#55575a');
        makePropMesh(group, new THREE.BoxGeometry(0.2, 0.76, 0.08), iron, [0, 0.4, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.72, 0.16, 0.08), iron, [0, 0.78, 0]);
        for (const y of [0.18, 0.43, 0.68]) makePropMesh(group, new THREE.CylinderGeometry(0.08, 0.08, 0.12, 10), material('#bd9a62'), [0, y, 0.07]);
    } else if (item.type === 'ribbon') {
        const blue = material('#548bb7');
        const end = makePropMesh(group, new THREE.BoxGeometry(0.9, 0.055, 0.22), blue, [0, 0.11, 0]);
        end.rotation.y = -0.3;
        const tail = makePropMesh(group, new THREE.BoxGeometry(0.46, 0.05, 0.18), material('#80b0ca'), [0.45, 0.11, 0.28]);
        tail.rotation.y = 0.34;
    } else if (item.type === 'plank') {
        const wood = material('#98704b');
        const stripe = material('#c49b68');
        const board = makePropMesh(group, new THREE.BoxGeometry(1.05, 0.13, 1.65), wood, [0, 0.12, 0]);
        board.rotation.y = -0.18;
        for (const x of [-0.32, 0.32]) makePropMesh(group, new THREE.BoxGeometry(0.04, 0.02, 1.42), stripe, [x, 0.19, 0]);
    } else if (item.type === 'rope') {
        const fiber = material('#c29a62');
        const coil = makePropMesh(group, new THREE.TorusGeometry(0.38, 0.07, 8, 22), fiber, [0, 0.16, 0]);
        coil.rotation.x = Math.PI / 2;
        const inner = makePropMesh(group, new THREE.TorusGeometry(0.19, 0.055, 8, 18), fiber, [0, 0.2, 0]);
        inner.rotation.x = Math.PI / 2;
        makePropMesh(group, new THREE.CylinderGeometry(0.06, 0.07, 0.72, 8), fiber, [0.5, 0.08, 0.12]);
    } else if (item.type === 'shard') {
        const crystal = new THREE.MeshStandardMaterial({ color: '#8dc9dc', emissive: '#276c91', emissiveIntensity: 0.7, metalness: 0.15, roughness: 0.25 });
        const shard = makePropMesh(group, new THREE.OctahedronGeometry(0.52, 0), crystal, [0, 0.62, 0]);
        shard.rotation.set(0.22, 0.45, 0.16);
        makePropMesh(group, new THREE.TorusGeometry(0.42, 0.035, 6, 20), material('#cfb563'), [0, 0.18, 0]);
    } else if (item.type === 'pan') {
        const wood = material('#9a633b');
        const iron = material('#3a4141');
        const panInside = material('#6a7370');
        for (const x of [-0.58, 0.58]) {
            for (const z of [-0.34, 0.34]) {
                makePropMesh(group, new THREE.CylinderGeometry(0.065, 0.08, 0.72, 7), wood, [x, 0.36, z]);
            }
        }
        makePropMesh(group, new THREE.BoxGeometry(1.55, 0.12, 1.02), wood, [0, 0.72, 0]);
        makePropMesh(group, new THREE.CylinderGeometry(0.48, 0.43, 0.12, 16), iron, [0, 0.84, 0]);
        makePropMesh(group, new THREE.CylinderGeometry(0.37, 0.37, 0.025, 16), panInside, [0, 0.91, 0]);
        const handle = makePropMesh(group, new THREE.CylinderGeometry(0.065, 0.08, 0.72, 8), iron, [0.69, 0.86, 0]);
        handle.rotation.z = -Math.PI / 2;
    } else if (item.type === 'map') {
        const wood = material('#805333');
        makePropMesh(group, new THREE.BoxGeometry(0.95, 0.14, 0.7), wood, [0, 0.09, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.13, 1.25, 0.13), wood, [0, 0.68, 0]);
        makePropMesh(group, new THREE.BoxGeometry(1.95, 1.38, 0.16), wood, [0, 1.7, 0]);
        const mapCanvas = document.createElement('canvas');
        mapCanvas.width = 320;
        mapCanvas.height = 220;
        const ctx = mapCanvas.getContext('2d');
        ctx.fillStyle = '#f2e4c5';
        ctx.fillRect(0, 0, mapCanvas.width, mapCanvas.height);
        ctx.strokeStyle = '#78a16a';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(35, 175);
        ctx.bezierCurveTo(120, 140, 100, 88, 180, 108);
        ctx.bezierCurveTo(220, 118, 235, 58, 286, 42);
        ctx.stroke();
        ctx.fillStyle = '#d98758';
        for (const [x, y] of [[70, 64], [245, 165], [158, 46]]) {
            ctx.beginPath();
            ctx.arc(x, y, 14, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#86b8d0';
        ctx.beginPath();
        ctx.arc(160, 112, 28, 0, Math.PI * 2);
        ctx.fill();
        const mapTexture = new THREE.CanvasTexture(mapCanvas);
        mapTexture.colorSpace = THREE.SRGBColorSpace;
        const face = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.16), new THREE.MeshBasicMaterial({ map: mapTexture }));
        face.position.set(0, 1.7, 0.087);
        group.add(face);
        const pin = makePropMesh(group, new THREE.SphereGeometry(0.09, 10, 8), material('#c0603a'), [0.54, 1.86, 0.11]);
        pin.scale.set(1, 1.25, 0.65);
    } else if (item.type === 'sign') {
        const wood = material('#805333');
        makePropMesh(group, new THREE.CylinderGeometry(0.1, 0.14, 2.2, 8), wood, [0, 1.1, 0]);
        makePropMesh(group, new THREE.BoxGeometry(2.3, 0.92, 0.16), wood, [0, 2.05, 0]);
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 192;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#f4e5c7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#805333';
        ctx.lineWidth = 12;
        ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);
        ctx.fillStyle = '#59412c';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.word.toLocaleUpperCase('es'), 256, 96, 460);
        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;
        const face = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 0.76), new THREE.MeshBasicMaterial({ map: texture }));
        face.position.set(0, 2.05, 0.086);
        group.add(face);
    } else if (item.type === 'flower') {
        const stem = material('#61824d');
        const petal = material('#f2cf54');
        const center = material('#c87939');
        for (const [x, z, height] of [[-0.34, 0.06, 0.92], [0, -0.08, 1.15], [0.34, 0.04, 0.82]]) {
            makePropMesh(group, new THREE.CylinderGeometry(0.025, 0.04, height, 6), stem, [x, height / 2, z]);
            for (let index = 0; index < 5; index++) {
                const angle = index / 5 * Math.PI * 2;
                const blossom = makePropMesh(group, new THREE.SphereGeometry(0.12, 8, 6), petal, [x + Math.cos(angle) * 0.16, height, z + Math.sin(angle) * 0.16]);
                blossom.scale.set(1, 0.7, 1);
            }
            makePropMesh(group, new THREE.SphereGeometry(0.095, 8, 6), center, [x, height, z]);
            for (const side of [-1, 1]) {
                const leaf = makePropMesh(group, new THREE.SphereGeometry(0.12, 8, 6), stem, [x + side * 0.12, height * 0.42, z]);
                leaf.scale.set(1.8, 0.45, 0.7);
                leaf.rotation.z = side * -0.35;
            }
        }
    } else if (item.type === 'basket') {
        const wicker = material('#a97843');
        const fruitColors = ['#c5533e', '#d8a53e', '#719453'];
        makePropMesh(group, new THREE.CylinderGeometry(0.48, 0.37, 0.64, 14, 1, true), wicker, [0, 0.38, 0]);
        const rim = makePropMesh(group, new THREE.TorusGeometry(0.47, 0.055, 7, 18), wicker, [0, 0.71, 0]);
        rim.rotation.x = Math.PI / 2;
        const handleCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-0.36, 0.67, 0), new THREE.Vector3(-0.27, 1.16, 0),
            new THREE.Vector3(0.27, 1.16, 0), new THREE.Vector3(0.36, 0.67, 0)
        ]);
        makePropMesh(group, new THREE.TubeGeometry(handleCurve, 12, 0.045, 6, false), wicker, [0, 0, 0]);
        for (let index = 0; index < 5; index++) {
            const angle = index / 5 * Math.PI * 2;
            makePropMesh(group, new THREE.SphereGeometry(0.16, 9, 7), material(fruitColors[index % fruitColors.length]), [Math.cos(angle) * 0.22, 0.77, Math.sin(angle) * 0.22]);
        }
    } else if (item.type === 'bell') {
        const bronze = material('#c5943f');
        const darkWood = material('#775338');
        makePropMesh(group, new THREE.BoxGeometry(0.16, 1.3, 0.16), darkWood, [0, 1.3, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.82, 0.14, 0.2), darkWood, [0, 1.95, 0]);
        makePropMesh(group, new THREE.CylinderGeometry(0.22, 0.4, 0.48, 14), bronze, [0, 1.55, 0]);
        makePropMesh(group, new THREE.SphereGeometry(0.08, 8, 6), material('#735031'), [0, 1.25, 0]);
    } else if (item.type === 'ball') {
        const red = material('#d94237');
        const white = material('#fff5df');
        makePropMesh(group, new THREE.SphereGeometry(0.48, 28, 20), red, [0, 0.49, 0]);
        for (const rotation of [[Math.PI / 2, 0, 0], [0, 0, 0], [0, Math.PI / 2, 0]]) {
            const seam = makePropMesh(group, new THREE.TorusGeometry(0.465, 0.018, 6, 40), white, [0, 0.49, 0]);
            seam.rotation.set(...rotation);
        }
    } else if (item.type === 'sandwich') {
        const bread = material('#e8c581');
        const crust = material('#9c6036');
        const lettuce = material('#57934d');
        const tomato = material('#cb5140');
        makePropMesh(group, new THREE.BoxGeometry(0.82, 0.12, 0.52), crust, [0, 0.93, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.78, 0.12, 0.48), bread, [0, 0.97, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.78, 0.08, 0.48), tomato, [0, 1.06, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.84, 0.07, 0.54), lettuce, [0, 1.13, 0]);
        makePropMesh(group, new THREE.BoxGeometry(0.8, 0.12, 0.5), bread, [0, 1.21, 0]);
    }
    return group;
}

function isDiscoveryRemovedByQuest(item) {
    if (!item.removeAfterQuest) return false;
    const questIndex = content.quests.findIndex(quest => quest.id === item.removeAfterQuest);
    return questIndex >= 0 && done.has(questIndex);
}

function isDiscoveryUnlocked(item) {
    if (!item.unlockAfterQuest) return true;
    const prerequisiteIndex = content.quests.findIndex(quest => quest.id === item.unlockAfterQuest);
    return prerequisiteIndex < 0 || done.has(prerequisiteIndex);
}

function shouldShowDiscoveryProp(item) {
    return isDiscoveryUnlocked(item) && !isDiscoveryRemovedByQuest(item) && (!item.hideOnDiscovery || !discoveredWords.has(item.id));
}

function shouldShowDiscoveryMarker(item) {
    return isDiscoveryUnlocked(item) && !isDiscoveryRemovedByQuest(item) && !discoveredWords.has(item.id) && !item.hideMarker;
}

function updateDiscoveryVisibility() {
    discoveryMarkers.forEach(({ item, marker }) => {
        marker.visible = shouldShowDiscoveryMarker(item);
    });
    for (const item of WORD_DISCOVERIES) {
        const prop = discoveryProps.get(item.id);
        if (prop) prop.visible = shouldShowDiscoveryProp(item);
    }
}

function buildThreatAtmosphere() {
    eraserStorm = new THREE.Group();
    const puffGeometry = new THREE.SphereGeometry(1, 12, 9);
    const cloudMaterial = new THREE.MeshStandardMaterial({
        color: '#34263f', emissive: '#211329', emissiveIntensity: 0.35,
        roughness: 1, transparent: true, opacity: 0.84, depthWrite: false
    });
    for (const [x, y, z, sx, sy, sz] of [
        [-5.2, 0, 0, 3.2, 2.1, 2.4], [-2.7, 1.1, 0.2, 3.5, 2.6, 2.8],
        [0, 0.1, 0, 4, 2.8, 3.2], [3.3, 0.8, -0.2, 3.4, 2.4, 2.7],
        [5.8, -0.1, 0.1, 2.8, 1.9, 2.3], [-1.2, -1.4, 0.6, 3.2, 1.8, 2.5],
        [2.3, -1.3, 0.7, 2.8, 1.7, 2.2],
        [-7.4, 0.7, -15, 4.5, 2.7, 3.8], [-2.1, -0.4, -17, 5.2, 2.8, 4.2],
        [4.2, 0.8, -16, 4.6, 2.6, 3.9], [8.1, -0.3, -12, 3.8, 2.2, 3.7],
        [-8.2, 0.2, 16, 4.5, 2.5, 4], [-2.6, 1, 20, 5.1, 2.9, 4.5],
        [4.2, -0.5, 22, 4.7, 2.7, 4.1], [9, 0.5, 19, 3.8, 2.4, 3.7],
        [-4.6, 0.1, 36, 4.9, 2.7, 4.5], [2.1, 0.9, 39, 5.2, 2.8, 4.7],
        [8.3, -0.4, 36, 4.5, 2.5, 4.2]
    ]) {
        const puff = new THREE.Mesh(puffGeometry, cloudMaterial);
        puff.position.set(x, y, z);
        puff.scale.set(sx, sy, sz);
        puff.castShadow = false;
        puff.receiveShadow = false;
        eraserStorm.add(puff);
    }
    const stormGlow = new THREE.PointLight('#82517f', 5, 28, 2);
    stormGlow.position.set(0, -0.5, 0.8);
    eraserStorm.add(stormGlow);
    eraserStorm.position.set(18, 12, -154);
    eraserStorm.userData.pressure = 0;
    eraserStorm.userData.cloudMaterial = cloudMaterial;
    eraserStorm.userData.stormGlow = stormGlow;
    scene.add(eraserStorm);

    const inkMaterial = new THREE.MeshBasicMaterial({ color: '#33223b', transparent: true, opacity: 0.38, depthWrite: false });
    const inkGeometry = new THREE.CircleGeometry(1, 24);
    inkScars = [];
    for (const [x, z, radius] of [[-5, -133, 2.5], [5, -112, 2.2], [-5, -92, 2.8], [5, -72, 2.5], [-5, -51, 3], [6, -31, 3.4]]) {
        const stain = new THREE.Mesh(inkGeometry, inkMaterial);
        stain.rotation.x = -Math.PI / 2;
        stain.position.set(x, 0.07, z);
        stain.scale.set(radius, radius, 1);
        stain.visible = false;
        stain.renderOrder = 1;
        scene.add(stain);
        inkScars.push(stain);
    }
}

function buildPlaza() {
    buildTown(scene, world, texLoader);
    buildThreatAtmosphere();
    discoveryMarkers = [];
    discoveryProps = new Map();
    for (const item of WORD_DISCOVERIES) {
        if (item.type !== 'fountain') {
            const prop = makeWordProp(item);
            prop.visible = shouldShowDiscoveryProp(item);
            scene.add(prop);
            discoveryProps.set(item.id, prop);
        }
        const marker = makeDiscoveryMarker();
        marker.position.set(item.pos[0], item.markerHeight, item.pos[2]);
        marker.visible = shouldShowDiscoveryMarker(item);
        scene.add(marker);
        discoveryMarkers.push({ item, marker });
    }
}
// The plaza is built after avatar customization is confirmed.

// ---------- Character model and NPCs ----------
const modelLoader = new GLTFLoader();
const npcModels = new Map();
const femalePlayerGltfPromise = modelLoader.loadAsync('assets/models/intro-explorer-protagonist.glb').catch(() => null);
const malePlayerGltfPromise = modelLoader.loadAsync('assets/models/male-player-adventure-explorer.glb').catch(() => null);
await Promise.all([
    femalePlayerGltfPromise,
    malePlayerGltfPromise,
    ...Object.entries(NPC_AVATAR_PRESETS)
        .filter(([, preset]) => preset.modelPath)
        .map(async ([npcId, preset]) => {
            try {
                npcModels.set(npcId, await modelLoader.loadAsync(preset.modelPath));
            } catch (error) {
                console.error(`No se pudo cargar el modelo de ${npcId}; se usará un avatar genérico del mismo género.`, error);
            }
        })
]);
const femalePlayerGltf = await femalePlayerGltfPromise;
const malePlayerGltf = await malePlayerGltfPromise;
let npcs = [];
let player = null;
let gameStarted = false;
let gameStarting = false;
let selectedAvatar = {
    ...window.playerSettings,
    outfitColor: window.playerSettings.outfitColor === '#c0603a' ? '#3b7890' : window.playerSettings.outfitColor,
    clothingTop: window.playerSettings.clothingIds?.top || window.playerSettings.clothingTop || 'shirt',
    clothingBottom: window.playerSettings.clothingIds?.bottom || window.playerSettings.clothingBottom || 'pants'
};
function getPlayerGltf(settings = selectedAvatar) {
    return settings.gender === 'female' ? femalePlayerGltf : malePlayerGltf;
}
let previewAvatar = createAvatarModel(getPlayerGltf(selectedAvatar)?.scene, selectedAvatar);
scene.add(previewAvatar);
const previewStage = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.84, 0.12, 12),
    new THREE.MeshStandardMaterial({ color: '#d5b98e', roughness: 0.88, flatShading: true })
);
previewStage.position.y = -0.07;
previewStage.receiveShadow = true;
scene.add(previewStage);
camera.position.set(0, 1.9, 4.6);
camera.lookAt(0, 0.92, 0);

function narrateFullPrologue(scene) {
    if ($('welcomeTranslation').getAttribute('aria-pressed') !== 'true') {
        speakSpanish(scene.es, { volume: 0.45 });
        return;
    }
    const synth = window.speechSynthesis;
    const Utterance = window.SpeechSynthesisUtterance;
    if (!synth || typeof Utterance !== 'function' || muted) return;
    synth.cancel();
    const utterance = new Utterance(scene.en);
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    utterance.volume = 0.45;
    const voices = synth.getVoices();
    utterance.voice = voices.find(voice => voice.lang?.toLowerCase().startsWith('en-us'))
        || voices.find(voice => voice.lang?.toLowerCase().startsWith('en'))
        || null;
    synth.speak(utterance);
}

function narrateFullEpilogue(scene) {
    if ($('epilogueTranslation').getAttribute('aria-pressed') !== 'true') {
        speakSpanish(scene.es, { volume: 0.45 });
        return;
    }
    const synth = window.speechSynthesis;
    const Utterance = window.SpeechSynthesisUtterance;
    if (!synth || typeof Utterance !== 'function' || muted) return;
    synth.cancel();
    const utterance = new Utterance(scene.en);
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    utterance.volume = 0.45;
    const voices = synth.getVoices();
    utterance.voice = voices.find(voice => voice.lang?.toLowerCase().startsWith('en-us'))
        || voices.find(voice => voice.lang?.toLowerCase().startsWith('en'))
        || null;
    synth.speak(utterance);
}

function isPrologueClipAvailable(path) {
    if (!fullPrologueClipAvailability.has(path)) {
        fullPrologueClipAvailability.set(path, fetch(`${path}?rosebud-optional`, { method: 'HEAD' })
            .then(response => response.ok)
            .catch(() => false));
    }
    return fullPrologueClipAvailability.get(path);
}

async function playPrologueSceneClip(paths, sceneIndex) {
    const video = $('prologueSceneVideo');
    for (const path of paths) {
        if (!await isPrologueClipAvailable(path)) continue;
        if (fullPrologueSceneIndex !== sceneIndex || $('fullPrologue').hidden) return;
        video.loop = true;
        video.addEventListener('loadeddata', () => {
            if (fullPrologueSceneIndex !== sceneIndex || $('fullPrologue').hidden) return;
            video.classList.add('ready');
            video.play().catch(() => {});
        }, { once: true });
        video.addEventListener('error', () => video.classList.remove('ready'), { once: true });
        video.src = path;
        video.load();
        return;
    }
}

function showFullPrologueScene(index) {
    const scene = FULL_PROLOGUE_SCENES[index];
    fullPrologueSceneIndex = index;
    const sceneVideo = $('prologueSceneVideo');
    sceneVideo.pause();
    sceneVideo.classList.remove('ready');
    if (scene.videoPaths) void playPrologueSceneClip(scene.videoPaths, index);
    const image = $('prologueSceneImage');
    image.classList.remove('drifting');
    image.src = scene.image;
    image.alt = scene.alt;
    void image.offsetWidth;
    image.classList.add('drifting');
    $('prologueSceneTitle').textContent = scene.title;
    $('prologueSceneEs').textContent = scene.es;
    $('prologueSceneEn').textContent = scene.en;
    $('prologueSceneSubtitle').textContent = scene.en;
    $('prologueSceneEn').hidden = $('welcomeTranslation').getAttribute('aria-pressed') !== 'true';

    const elapsed = index * (FULL_PROLOGUE_SCENE_MS / 1000);
    const elapsedLabel = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
    $('prologueSceneCount').textContent = `CAPÍTULO ${index + 1} DE ${FULL_PROLOGUE_SCENES.length} · ${elapsedLabel} / 02:00`;
    const progress = $('prologueProgress');
    const fill = $('prologueProgressFill');
    progress.setAttribute('aria-valuenow', String(Math.round(index / FULL_PROLOGUE_SCENES.length * 100)));
    fill.style.transition = 'none';
    fill.style.width = `${index / FULL_PROLOGUE_SCENES.length * 100}%`;
    requestAnimationFrame(() => {
        fill.style.transition = `width ${FULL_PROLOGUE_SCENE_MS}ms linear`;
        fill.style.width = `${(index + 1) / FULL_PROLOGUE_SCENES.length * 100}%`;
    });
    $('prologueProgressText').textContent = `Escena ${index + 1} de ${FULL_PROLOGUE_SCENES.length} · La narración avanza en español${$('welcomeTranslation').getAttribute('aria-pressed') === 'true' ? ' e inglés' : ''}.`;
    narrateFullPrologue(scene);

    clearTimeout(fullPrologueTimer);
    fullPrologueTimer = setTimeout(() => {
        if (index + 1 < FULL_PROLOGUE_SCENES.length) {
            showFullPrologueScene(index + 1);
            return;
        }
        window.speechSynthesis?.cancel();
        $('prologueSceneCount').textContent = 'PRÓLOGO COMPLETO · 02:00';
        $('prologueProgressText').textContent = 'La historia está en tus manos. ¡Es hora de salvar los pueblos!';
        $('prologueFinish').hidden = false;
        $('prologueFinish').focus();
    }, FULL_PROLOGUE_SCENE_MS);
}

async function playEpilogueSceneClip(paths, sceneIndex) {
    const video = $('epilogueSceneVideo');
    for (const path of paths) {
        if (!await isPrologueClipAvailable(path)) continue;
        if (fullEpilogueSceneIndex !== sceneIndex || $('epilogue').hidden) return;
        video.loop = true;
        video.addEventListener('loadeddata', () => {
            if (fullEpilogueSceneIndex !== sceneIndex || $('epilogue').hidden) return;
            video.classList.add('ready');
            video.play().catch(() => {});
        }, { once: true });
        video.addEventListener('error', () => video.classList.remove('ready'), { once: true });
        video.src = path;
        video.load();
        return;
    }
}

function showFullEpilogueScene(index) {
    const scene = FULL_EPILOGUE_SCENES[index];
    if (!scene) return;
    fullEpilogueSceneIndex = index;
    const video = $('epilogueSceneVideo');
    video.pause();
    video.classList.remove('ready');
    if (scene.videoPaths) void playEpilogueSceneClip(scene.videoPaths, index);
    const image = $('epilogueSceneImage');
    image.classList.remove('drifting');
    image.src = scene.image;
    image.alt = scene.alt;
    void image.offsetWidth;
    image.classList.add('drifting');
    $('epilogueTitle').textContent = scene.title;
    $('epilogueStoryEs').textContent = scene.es;
    $('epilogueStoryEn').textContent = scene.en;
    $('epilogueStoryEn').hidden = $('epilogueTranslation').getAttribute('aria-pressed') !== 'true';
    $('epilogueSceneSubtitle').textContent = scene.en;

    const elapsed = index * (FULL_EPILOGUE_SCENE_MS / 1000);
    const total = Math.round(FULL_EPILOGUE_SCENE_MS * FULL_EPILOGUE_SCENES.length / 1000);
    const formatTime = seconds => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    $('epilogueSceneCount').textContent = `CAPÍTULO ${index + 1} DE ${FULL_EPILOGUE_SCENES.length} · ${formatTime(elapsed)} / ${formatTime(total)}`;
    const progress = $('epilogueProgress');
    const fill = $('epilogueProgressFill');
    progress.setAttribute('aria-valuenow', String(Math.round(index / FULL_EPILOGUE_SCENES.length * 100)));
    fill.style.transition = 'none';
    fill.style.width = `${index / FULL_EPILOGUE_SCENES.length * 100}%`;
    requestAnimationFrame(() => {
        fill.style.transition = `width ${FULL_EPILOGUE_SCENE_MS}ms linear`;
        fill.style.width = `${(index + 1) / FULL_EPILOGUE_SCENES.length * 100}%`;
    });
    $('epilogueProgressText').textContent = `Escena ${index + 1} de ${FULL_EPILOGUE_SCENES.length} · Narración en ${$('epilogueTranslation').getAttribute('aria-pressed') === 'true' ? 'inglés' : 'español'}; subtítulos en inglés.`;
    $('epilogueFinish').hidden = true;
    narrateFullEpilogue(scene);

    clearTimeout(fullEpilogueTimer);
    fullEpilogueTimer = window.setTimeout(() => {
        if (index + 1 < FULL_EPILOGUE_SCENES.length) {
            showFullEpilogueScene(index + 1);
            return;
        }
        window.speechSynthesis?.cancel();
        video.pause();
        $('epilogueSceneCount').textContent = `EPÍLOGO COMPLETO · ${formatTime(total)}`;
        $('epilogueProgressText').textContent = 'La campana ha devuelto sus nombres a los pueblos. ¡Gracias por unir sus voces!';
        progress.setAttribute('aria-valuenow', '100');
        fill.style.transition = 'width .4s ease';
        fill.style.width = '100%';
        $('epilogueFinish').hidden = false;
        $('epilogueFinish').focus();
    }, FULL_EPILOGUE_SCENE_MS);
}

function startFullEpilogue() {
    clearTimeout(fullEpilogueTimer);
    window.speechSynthesis?.cancel();
    if (!$('dialog').hidden) closeDialog();
    player?.pause();
    $('epilogue').hidden = false;
    $('epilogueFinish').hidden = true;
    $('epilogueReplayBtn').hidden = true;
    showFullEpilogueScene(0);
    $('epilogueTranslation').focus();
}

function startFullPrologue() {
    clearTimeout(fullPrologueTimer);
    window.speechSynthesis?.cancel();
    player?.pause();
    $('fullPrologue').hidden = false;
    $('prologueFinish').hidden = true;
    showFullPrologueScene(0);
    $('prologueTranslation').focus();
}

function showWelcomeIfNeeded() {
    try {
        if (localStorage.getItem(WELCOME_STORAGE_KEY) === '1') return;
    } catch {}
    $('welcome').hidden = false;
    player?.pause();
    startFullPrologue();
}

function closeWelcome() {
    if ($('welcome').hidden) return;
    clearTimeout(fullPrologueTimer);
    window.speechSynthesis?.cancel();
    $('prologueSceneVideo')?.pause();
    $('fullPrologue').hidden = true;
    $('welcome').hidden = true;
    try {
        localStorage.setItem(WELCOME_STORAGE_KEY, '1');
    } catch {}
    player?.start();
    queueEpilogueAfterStory(700);
}

function queueEpilogueAfterStory(delay = 0) {
    if (!epilogueUnlocked || epilogueAutoPlayed) return;
    clearTimeout(epilogueTimer);
    if (!$('welcome').hidden || !$('fullPrologue').hidden) return;
    epilogueTimer = window.setTimeout(() => {
        if (epilogueAutoPlayed || !$('welcome').hidden || !$('fullPrologue').hidden) return;
        epilogueAutoPlayed = true;
        showEpilogue();
    }, delay);
}

function showEpilogue() {
    if (!epilogueUnlocked) return;
    clearTimeout(epilogueTimer);
    epilogueAutoPlayed = true;
    $('epilogueTranslation').setAttribute('aria-pressed', 'false');
    $('epilogueTranslation').textContent = 'Ver ayuda en inglés';
    startFullEpilogue();
}

function previewEpilogue() {
    if (!player || !gameStarted) return;
    $('editor').hidden = true;
    $('epilogueTranslation').setAttribute('aria-pressed', 'false');
    $('epilogueTranslation').textContent = 'Ver ayuda en inglés';
    startFullEpilogue();
}

function closeEpilogue() {
    clearTimeout(fullEpilogueTimer);
    window.speechSynthesis?.cancel();
    $('epilogueSceneVideo').pause();
    $('epilogueSceneVideo').classList.remove('ready');
    $('epilogue').hidden = true;
    $('epilogueReplayBtn').hidden = !epilogueUnlocked;
    player?.start();
    (epilogueUnlocked ? $('epilogueReplayBtn') : $('editBtn')).focus();
}

function toggleEpilogueEnglish() {
    const showEnglish = $('epilogueTranslation').getAttribute('aria-pressed') !== 'true';
    $('epilogueTranslation').setAttribute('aria-pressed', String(showEnglish));
    $('epilogueTranslation').textContent = showEnglish ? 'Ocultar inglés' : 'Ver ayuda en inglés';
    $('epilogueStoryEn').hidden = !showEnglish;
    const scene = FULL_EPILOGUE_SCENES[fullEpilogueSceneIndex];
    if (scene && !$('epilogue').hidden) narrateFullEpilogue(scene);
}

function syncCustomizationButtons() {
    const capabilities = previewAvatar.userData.avatarCustomization?.capabilities || {};
    document.querySelectorAll('[data-avatar-capability]').forEach(section => {
        section.hidden = !capabilities[section.dataset.avatarCapability];
    });
    document.querySelectorAll('[data-avatar-group][data-avatar-value]').forEach(button => {
        button.setAttribute('aria-pressed', String(selectedAvatar[button.dataset.avatarGroup] === button.dataset.avatarValue));
    });
    for (const [group, sliderId, outputId] of [
        ['heightScale', 'heightSlider', 'heightValue'],
        ['weightScale', 'weightSlider', 'weightValue']
    ]) {
        const slider = $(sliderId);
        const output = $(outputId);
        const percent = Math.round((selectedAvatar[group] || 1) * 100);
        slider.value = String(percent);
        output.value = `${percent}%`;
        output.textContent = `${percent}%`;
    }
}

$('customizer').addEventListener('click', event => {
    const button = event.target.closest('[data-avatar-group][data-avatar-value]');
    if (!button || gameStarting || gameStarted) return;
    const group = button.dataset.avatarGroup;
    selectedAvatar[group] = button.dataset.avatarValue;
    if (group === 'hairStyle') selectedAvatar.hairMeshIndex = ['short', 'long', 'textured'].indexOf(selectedAvatar.hairStyle);
    if (group === 'gender') {
        if (selectedAvatar.gender === 'female') {
            selectedAvatar.hairStyle = 'long';
            selectedAvatar.hairMeshIndex = 1;
            if (selectedAvatar.outfitColor === '#c0603a') selectedAvatar.outfitColor = '#3b7890';
        }
        const previousAvatar = previewAvatar;
        previewAvatar = createAvatarModel(getPlayerGltf(selectedAvatar).scene, selectedAvatar);
        scene.remove(previousAvatar);
        scene.add(previewAvatar);
        previousAvatar.traverse(object => {
            if (!object.isMesh || !object.material) return;
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach(material => material.dispose());
        });
    } else {
        applyAvatarCustomization(previewAvatar, selectedAvatar);
    }
    syncCustomizationButtons();
});
$('customizer').addEventListener('input', event => {
    const input = event.target.closest('input[data-avatar-group]');
    if (!input || gameStarting || gameStarted) return;
    const group = input.dataset.avatarGroup;
    if (group !== 'heightScale' && group !== 'weightScale') return;
    selectedAvatar[group] = Number(input.value) / 100;
    const output = $(group === 'heightScale' ? 'heightValue' : 'weightValue');
    output.value = `${input.value}%`;
    output.textContent = `${input.value}%`;
    applyAvatarCustomization(previewAvatar, selectedAvatar);
});
syncCustomizationButtons();

function makeQuestMarker(symbol, fill = '#fff9e9', stroke = '#d28a45') {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(64, 64, 57, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = stroke;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '68px serif';
    ctx.fillText(symbol || '⭐', 64, 68);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthTest: false }));
    marker.scale.set(0.72, 0.72, 1);
    return marker;
}

function makeDiscoveryMarker() {
    const marker = makeQuestMarker('?');
    marker.scale.set(0.5, 0.5, 1);
    return marker;
}

function clearSprite(sprite) {
    scene.remove(sprite);
    sprite.material.map?.dispose();
    sprite.material.dispose();
}

function makeLabel(text, color) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(4, 4, 504, 88, 40);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 44px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(text, 256, 64);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    sprite.scale.set(2.4, 0.45, 1);
    return sprite;
}

function resolveNpcId(quest) {
    if (Object.hasOwn(NPC_AVATAR_PRESETS, quest.id)) return quest.id;
    if (quest.id === 'intro_archive_page') return 'npc_ines';
    // Backward compatibility for plazaContent saved before stable NPC IDs existed.
    if (quest.npc === 'Panadera Lucía') return 'npc_panadera';
    if (quest.npc === 'Niño Pablo') return 'npc_pablo';
    if (quest.npc === 'Guardia Marta') return 'npc_marta';
    return null;
}

function spawnNpcs() {
    npcs.forEach(n => {
        n.handle.remove();
        n.nameButton?.remove();
        clearSprite(n.marker);
    });
    npcs = content.quests.map((quest, index) => {
        const npcId = resolveNpcId(quest);
        const preset = npcId ? NPC_AVATAR_PRESETS[npcId] : null;
        const nameGender = voiceGenderFromName(quest.npc);
        const gender = quest.voiceGender || preset?.gender || nameGender || 'male';
        const presetMatchesGender = Boolean(preset && (!preset.gender || preset.gender === gender));
        const npcGltf = (presetMatchesGender && npcId ? npcModels.get(npcId) : null)
            || (gender === 'female' ? femalePlayerGltf : malePlayerGltf);
        const height = presetMatchesGender ? (preset.npcHeight ?? 1.75) : 1.75;
        const genericColors = ['#3b7890', '#60834a', '#e0b64f', '#754e86', '#c0603a', '#f1e5ce', '#4f8fe0'];
        const hairColors = ['#3b261e', '#6a3f27', '#d8a64f', '#29242a', '#a94d35'];
        const skinTones = ['#f0c7a0', '#c78355', '#a96948', '#804a38', '#61392f'];
        const styleSets = gender === 'female' ? ['long', 'textured', 'short'] : ['short', 'textured', 'long'];
        const model = presetMatchesGender
            ? createNpcAvatarModel(npcGltf.scene, npcId)
            : createAvatarModel(npcGltf.scene, {
                gender,
                hairStyle: styleSets[index % styleSets.length],
                hairColor: hairColors[(index * 3 + 1) % hairColors.length],
                outfitColor: genericColors[(index * 2 + 3) % genericColors.length],
                skinTone: skinTones[(index * 3 + 2) % skinTones.length],
                clothingIds: { top: index % 3 === 0 ? 'jacket' : 'shirt', bottom: 'pants' }
            });
        const modelAnimations = Array.isArray(npcGltf.animations) ? npcGltf.animations : [];
        const modelHasWalk = modelAnimations.some(clip => /^(walk|run|sprint)(_|$)/i.test(clip.name || ''));
        const fallbackAnimations = presetMatchesGender ? [] : (gender === 'female' ? femalePlayerGltf : malePlayerGltf).animations || [];
        const fallbackNames = new Set(['idle', 'walk', 'run', 'interact']);
        const modelAnimationNames = new Set(modelAnimations.map(clip => clip.name?.toLowerCase()));
        const npcAnimations = modelHasWalk ? modelAnimations : [
            ...modelAnimations,
            ...fallbackAnimations.filter(clip => fallbackNames.has(clip.name?.toLowerCase()) && !modelAnimationNames.has(clip.name?.toLowerCase()))
        ];
        const handle = world.addNpc({
            model,
            animations: npcAnimations,
            feet: quest.pos,
            height,
            radius: npcId === 'npc_pablo' ? 0.3 : 0.35
        });
        scene.add(handle.root);
        turnNpcToward({ handle }, -quest.pos[0], -quest.pos[2]);
        const labelY = height + 0.55;
        const nameButton = document.createElement('button');
        nameButton.type = 'button';
        nameButton.hidden = true;
        nameButton.className = 'npc-name-button';
        nameButton.textContent = quest.npc;
        nameButton.title = `Hablar con ${quest.npc}`;
        nameButton.setAttribute('aria-label', `Hablar con ${quest.npc}`);
        nameButton.dataset.rosebloxTouch = 'button';
        nameButton.style.setProperty('--npc-color', quest.color || '#c0603a');
        const marker = makeQuestMarker(quest.icon || ['🥖', '🐕', '🧭'][index % 3]);
        const markerY = height + 1.3;
        marker.position.set(quest.pos[0], markerY, quest.pos[2]);
        scene.add(marker);
        const npcEntry = {
            handle, nameButton, nameVisible: true, marker, labelY, markerY, quest, index, npcId, voiceGender: gender,
            homeFacing: [-quest.pos[0], -quest.pos[2]],
            returningHome: false,
            wanderTarget: null,
            wanderWait: Math.random() * 1.8,
            wanderSpeed: 0.65 + Math.random() * 0.3,
            questStatus: null,
            storyThreat: quest.id === 'npc_borradora_final',
            storyTarget: new THREE.Vector3(quest.pos[0], 0, quest.pos[2])
        };
        nameButton.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            if (!player?.active || !npcEntry.nameVisible || !npcEntry.handle.root.visible) return;
            const playerPosition = player.position;
            const npcPosition = npcEntry.handle.position;
            if (Math.hypot(npcPosition.x - playerPosition.x, npcPosition.z - playerPosition.z) > NPC_INTERACTION_RADIUS) {
                toast(`Acércate a ${npcEntry.quest.npc} para hablar.`);
                return;
            }
            openDialog(npcEntry);
        });
        $('npcLabels').appendChild(nameButton);
        return npcEntry;
    });
    renderQuests();
    syncEraserApproach(false);
    updateSharedCharacterVisibility();
}

function updateSharedCharacterVisibility() {
    const activeMainIndex = content.quests.findIndex((quest, index) => !quest.optional && !done.has(index));
    for (const npc of npcs) {
        if (!npc.quest.sharedCharacter) continue;
        const visible = npc.index === activeMainIndex;
        npc.handle.root.visible = visible;
        npc.nameVisible = visible;
        npc.nameButton.hidden = !visible;
        npc.marker.visible = visible;
        if (!visible) {
            npc.handle.setVelocity([0, 0, 0]);
            npc.wanderTarget = null;
            npc.returningHome = false;
        }
    }
}

function syncEraserApproach() {
    const taskTotal = Math.max(1, content.quests.length);
    const tasksDone = content.quests.reduce((count, quest, index) => count + (done.has(index) ? 1 : 0), 0);
    const progress = THREE.MathUtils.clamp(tasksDone / taskTotal, 0, 1);
    const nextStage = Math.min(STORY_PRESSURE_STAGES.length - 1, Math.floor(progress * STORY_PRESSURE_STAGES.length));
    const stageChanged = storyPressureStage >= 0 && nextStage > storyPressureStage;
    storyPressureStage = nextStage;

    scene.fog.color.set('#cfe6f0').lerp(new THREE.Color('#76677c'), progress * 0.82);
    scene.fog.near = 42 - progress * 12;
    scene.fog.far = 185 - progress * 42;
    sun.color.set('#fff0d0').lerp(new THREE.Color('#a592ad'), progress * 0.58);
    sun.intensity = 2 - progress * 0.72;

    if (eraserStorm) {
        const cloudScale = 0.9 + progress * 3.4;
        eraserStorm.scale.set(cloudScale, 0.9 + progress * 1.7, 0.95 + progress * 3.15);
        eraserStorm.position.x = THREE.MathUtils.lerp(18, 1, progress);
        eraserStorm.position.z = THREE.MathUtils.lerp(-154, -66, progress);
        eraserStorm.userData.pressure = progress;
        const cloudMaterial = eraserStorm.userData.cloudMaterial;
        cloudMaterial.opacity = 0.6 + progress * 0.32;
        cloudMaterial.color.set('#62576d').lerp(new THREE.Color('#211427'), progress);
        cloudMaterial.emissive.set('#302539').lerp(new THREE.Color('#35112d'), progress);
        cloudMaterial.emissiveIntensity = 0.12 + progress * 0.48;
        eraserStorm.userData.stormGlow.intensity = 1.8 + progress * 4.8;
    }
    inkScars.forEach((stain, index) => {
        stain.visible = progress >= (index + 1) / (inkScars.length + 1);
    });

    const eraser = npcs.find(npc => npc.storyThreat);
    if (eraser) {
        eraser.storyTarget.set(THREE.MathUtils.lerp(18, 6, progress), 0, THREE.MathUtils.lerp(-139, -48, progress));
        const defeated = done.has(eraser.index);
        const activeMainIndex = content.quests.findIndex((quest, index) => !quest.optional && !done.has(index));
        const revealBoss = !defeated && activeMainIndex === eraser.index;
        eraser.handle.root.visible = revealBoss;
        eraser.nameVisible = revealBoss;
        eraser.nameButton.hidden = !revealBoss;
        eraser.marker.visible = revealBoss;
    }
    return stageChanged;
}

function projectWorldPoint(x, y, z, rect) {
    const point = new THREE.Vector3(x, y, z).project(camera);
    if (point.z < -1 || point.z > 1) return null;
    return {
        x: rect.left + (point.x + 1) * 0.5 * rect.width,
        y: rect.top + (1 - point.y) * 0.5 * rect.height
    };
}

function canInteractWithNpc(npc) {
    if (!npc) return false;
    if (done.has(npc.index)) return true;
    if (npc.quest.optional) return isQuestUnlocked(npc.quest);
    return npc.index === content.quests.findIndex((quest, index) => !quest.optional && !done.has(index));
}

function updateNpcNameButtons(time) {
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    camera.updateMatrixWorld(true);
    const sideInset = Math.min(116, rect.width * 0.32);
    for (const npc of npcs) {
        const button = npc.nameButton;
        if (!npc.nameVisible || !npc.handle.root.visible || !player?.active || npc !== nearNpc || !canInteractWithNpc(npc)) {
            button.hidden = true;
            continue;
        }
        const position = npc.handle.position;
        const bob = Math.sin(time / 400 + npc.index) * 0.06;
        const point = projectWorldPoint(position.x, position.y + npc.labelY + bob, position.z, rect);
        if (!point || point.x < rect.left || point.x > rect.right || point.y < rect.top + 42 || point.y > rect.bottom + 8) {
            button.hidden = true;
            continue;
        }
        button.hidden = false;
        button.style.left = `${THREE.MathUtils.clamp(point.x, rect.left + sideInset, rect.right - sideInset)}px`;
        button.style.top = `${point.y}px`;
    }
}

function handleWorldSelection(selection = {}) {
    const event = selection.event;
    if (!player?.active || !event) return;
    const rect = renderer.domElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    camera.updateMatrixWorld();

    let closest = null;
    const consider = (target, point, radius) => {
        if (!point) return;
        const normalizedDistance = Math.hypot(event.clientX - point.x, event.clientY - point.y) / radius;
        if (normalizedDistance <= 1 && (!closest || normalizedDistance < closest.distance)) {
            closest = { target, distance: normalizedDistance };
        }
    };

    for (const npc of npcs) {
        if (!npc.handle.root.visible) continue;
        const position = npc.handle.position;
        const x = position.x;
        const z = position.z;
        const bottom = projectWorldPoint(x, position.y + 0.12, z, rect);
        const top = projectWorldPoint(x, position.y + npc.markerY + 0.2, z, rect);
        if (!bottom || !top) continue;
        const height = Math.abs(bottom.y - top.y);
        const center = { x: (bottom.x + top.x) * 0.5, y: (bottom.y + top.y) * 0.5 };
        consider({ npc }, center, Math.max(46, Math.min(92, height * 0.46)));
        consider({ npc }, projectWorldPoint(x, position.y + npc.labelY, z, rect), 42);
        consider({ npc }, projectWorldPoint(x, position.y + npc.markerY, z, rect), 36);
    }

    for (const item of WORD_DISCOVERIES) {
        const markerEntry = discoveryMarkers.find(entry => entry.item.id === item.id);
        const prop = discoveryProps.get(item.id);
        const markerVisible = Boolean(markerEntry?.marker.visible);
        if (!markerVisible && !prop?.visible) continue;
        const point = markerVisible
            ? projectWorldPoint(item.pos[0], item.markerHeight, item.pos[2], rect)
            : projectWorldPoint(item.pos[0], item.type === 'fountain' ? 1.1 : 0.65, item.pos[2], rect);
        consider({ item }, point, markerVisible ? 36 : 42);
    }

    if (!closest) return;
    const target = closest.target;
    const position = player.position;
    if (target.npc) {
        const npcPosition = target.npc.handle.position;
        const distance = Math.hypot(npcPosition.x - position.x, npcPosition.z - position.z);
        if (distance > NPC_INTERACTION_RADIUS) {
            toast(`Acércate a ${target.npc.quest.npc} para hablar. Sigue el marcador sobre su cabeza.`);
            return;
        }
        openDialog(target.npc);
        return;
    }

    const distance = Math.hypot(target.item.pos[0] - position.x, target.item.pos[2] - position.z);
    if (distance > (target.item.radius || WORD_INTERACTION_RADIUS)) {
        toast(`Acércate para descubrir «${target.item.word}». Sigue el marcador o busca el objeto.`);
        return;
    }
    openWordDiscovery(target.item);
}

async function startGame() {
    if (gameStarting || gameStarted) return;
    gameStarting = true;
    const readyButton = $('readyBtn');
    readyButton.disabled = true;
    readyButton.textContent = 'Cargando…';
    savePlayerSettings(selectedAvatar);
    music.play().catch(() => {});
    try {
        world = await createWorld();
        buildPlaza();
        spawnNpcs();
        previewAvatar.rotation.y = 0;
        player = await world.addPlayer({
            camera,
            canvas: renderer.domElement,
            model: previewAvatar,
            animations: getPlayerGltf(selectedAvatar)?.animations || [],
            feet: [0, 0.1, 4],
            height: 1.75 * (selectedAvatar.heightScale || 1),
            view: 'third',
            controlMode: 'mmo',
            touch: window.matchMedia('(pointer: coarse)').matches ? true : 'auto',
            lockPointer: false,
            animate: true
        });
        scene.add(player.root);
        scene.remove(previewAvatar);
        scene.remove(previewStage);
        $('customizer').hidden = true;
        document.body.classList.add('playing');
        gameStarted = true;
        player.start();
        localIdentity = { id: net.myId, name: net.name, avatar: selectedAvatar, completedCount: personalQuestCompletions.size };
        renderPlayerCards();
        net.publish({
            pos: playerPosArray(),
            avatar: selectedAvatar,
            personalCompletedQuestIds: [...personalQuestCompletions],
            completedQuests: [...done],
            completedQuestIds: [...done].map(index => content.quests[index]?.id).filter(Boolean)
        });
        net.requestProgress();
        pendingQuestProgress.splice(0).forEach(event => mergeSharedQuestProgress(event, event.playerName, event.type === 'questComplete'));
        pendingWordDiscoveries.splice(0).forEach(applyWordDiscovery);
        showWelcomeIfNeeded();
    } catch (error) {
        console.error('No se pudo iniciar la plaza:', error);
        gameStarting = false;
        readyButton.disabled = false;
        readyButton.textContent = 'Listo →';
        $('customIntro').textContent = 'No se pudo cargar la plaza. Comprueba la conexión e inténtalo de nuevo.';
    }
}

// ---------- Audio ----------
const music = new Audio('assets/audio/plaza-music.mp3');
music.loop = true;
music.volume = 0.35;
const successSfx = new Audio('assets/audio/success.mp3');
let muted = false;
function playSuccess() {
    if (!muted) {
        successSfx.currentTime = 0;
        successSfx.play().catch(() => {});
    }
}

function speakSpanish(text, options = {}) {
    const synth = window.speechSynthesis;
    const Utterance = window.SpeechSynthesisUtterance;
    const phrase = String(text || '').trim();
    if (!synth || typeof Utterance !== 'function' || !phrase || muted) return;

    synth.cancel();
    const utterance = new Utterance(phrase);
    utterance.lang = 'es-ES';
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.volume = Math.max(0, Math.min(1, Number(options.volume ?? 1)));
    const voices = synth.getVoices();
    utterance.voice = voices.find(voice => voice.lang?.toLowerCase() === 'es-es')
        || voices.find(voice => voice.lang?.toLowerCase().startsWith('es'))
        || null;
    synth.speak(utterance);
}

const VOICE_NAME_HINTS = {
    female: new Set(['ana', 'helena', 'elena', 'laura', 'sabina', 'monica', 'lucia', 'sofia', 'paulina', 'elvira', 'dalia', 'renata', 'camila', 'andrea', 'lola', 'maria', 'ines', 'pilar', 'marisol', 'valentina', 'teresa', 'claudia', 'carmen', 'victoria', 'natalia', 'julia', 'rosa', 'alma', 'celia', 'eva', 'vera', 'luz', 'mila', 'nora', 'marta', 'mar', 'ximena', 'samantha', 'jenny', 'aria', 'sara', 'sonia', 'tessa', 'zira', 'lupe', 'ava', 'joanna', 'kendra', 'kimberly', 'salli', 'nina', 'alba', 'isabel', 'beatriz', 'irene', 'paula', 'olivia', 'emma', 'mia', 'conchita', 'penelope', 'vitoria', 'female', 'woman', 'feminine', 'mujer', 'femenina', 'panadera', 'bibliotecaria', 'cartografa', 'pescadora', 'botanica', 'maestra', 'borradora', 'guardiana', 'defensora', 'ayudante', 'farolera', 'curandera', 'carpintera', 'campanera', 'tintera', 'boticaria']),
    male: new Set(['pablo', 'alvaro', 'jorge', 'raul', 'diego', 'gonzalo', 'juan', 'enrique', 'tomas', 'andres', 'miguel', 'carlos', 'mateo', 'nicolas', 'nico', 'antonio', 'marcos', 'sergio', 'francisco', 'mario', 'rodrigo', 'luis', 'bruno', 'teo', 'dani', 'kai', 'gil', 'abel', 'omar', 'milo', 'david', 'daniel', 'javier', 'roberto', 'emilio', 'guillermo', 'manuel', 'rafael', 'ricardo', 'adrian', 'male', 'man', 'masculine', 'hombre', 'masculino', 'frutero', 'posadero', 'mercader', 'campanero', 'explorador', 'cartografo', 'mensajero', 'resinero', 'carpintero'])
};

function voiceGenderFromName(name) {
    if (name && typeof name === 'object') {
        const declaredGender = String(name.gender || name.voiceGender || '').toLowerCase();
        if (declaredGender.includes('female') || declaredGender.includes('femin')) return 'female';
        if (declaredGender.includes('male') || declaredGender.includes('mascul')) return 'male';
        name = `${name.name || ''} ${name.voiceURI || ''}`;
    }
    const tokens = String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]+/g) || [];
    if (tokens.some(token => VOICE_NAME_HINTS.female.has(token))) return 'female';
    if (tokens.some(token => VOICE_NAME_HINTS.male.has(token))) return 'male';
    return null;
}

const INES_VOICE_ID = 'ines';

function isInesCharacter(npc) {
    return npc?.quest?.sharedCharacter === 'ines'
        || npc?.npcId === 'npc_ines'
        || npc?.quest?.id === 'intro_archive_page';
}
const npcVoiceAssignments = new Map();
const npcVoiceProfileIndexes = new Map();
const npcVoiceWarnings = new Set();
let npcSpeechRequestId = 0;
let activeNpcAudio = null;
let activeNpcFallbackTimer = 0;

const REMOTE_SPANISH_VOICE_POOLS = Object.freeze({
    female: Object.freeze(['Conchita', 'Lucia', 'Penelope', 'Lupe', 'Mia']),
    male: Object.freeze(['Enrique', 'Miguel'])
});
const npcRemoteVoiceAssignments = new Map();

function normalizeVoicePhrase(text) {
    return String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim();
}

const INES_RECORDED_FALLBACKS = new Map([
    ['hola soy ines la biblioteca guarda nuestra ultima esperanza', 'assets/audio/ines-elder-spanish-voice-sample.mp3'],
    ['me recomiendas un libro de aventuras que sea emocionante', 'assets/audio/ines-book-recommendation-recording.mp3'],
    ['la campana del valle puede detenerla reune los tres sellos', 'assets/audio/ines-mission-complete-recording.mp3']
]);
for (const path of INES_RECORDED_FALLBACKS.values()) {
    const preload = new Audio(path);
    preload.preload = 'auto';
    preload.load();
}

function findInesRecordedFallback(phrase, npc) {
    return isInesCharacter(npc) ? INES_RECORDED_FALLBACKS.get(normalizeVoicePhrase(phrase)) || null : null;
}

function stableVoiceHash(value) {
    return [...String(value || '')].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0, 7);
}

function voiceProfileIndex(identity) {
    if (!npcVoiceProfileIndexes.has(identity)) npcVoiceProfileIndexes.set(identity, npcVoiceProfileIndexes.size);
    return npcVoiceProfileIndexes.get(identity);
}

function selectRemoteSpanishVoice(gender, identity, attempt = 0) {
    const pool = REMOTE_SPANISH_VOICE_POOLS[gender] || REMOTE_SPANISH_VOICE_POOLS.female;
    const preferred = identity === INES_VOICE_ID ? 'Conchita'
        : identity === 'intro_smith_medallion' ? 'Enrique'
            : null;
    if (!npcRemoteVoiceAssignments.has(identity)) {
        npcRemoteVoiceAssignments.set(identity, preferred || pool[stableVoiceHash(identity) % pool.length]);
    }
    const first = preferred || npcRemoteVoiceAssignments.get(identity);
    const ordered = [first, ...pool.filter(voiceName => voiceName !== first)];
    return ordered[Math.min(attempt, ordered.length - 1)];
}

function selectSpanishTtsVoice(gender, identity, voices) {
    const spanishVoices = voices.filter(candidate => candidate.lang?.toLowerCase().startsWith('es'));
    const matchingGender = spanishVoices.filter(candidate => voiceGenderFromName(candidate) === gender);
    if (!matchingGender.length) return spanishVoices.find(candidate => !voiceGenderFromName(candidate)) || null;
    const assignedId = npcVoiceAssignments.get(identity);
    if (assignedId) {
        const assignedVoice = matchingGender.find(candidate => (candidate.voiceURI || candidate.name) === assignedId);
        if (assignedVoice) return assignedVoice;
    }
    const voice = matchingGender[stableVoiceHash(identity) % matchingGender.length];
    npcVoiceAssignments.set(identity, voice.voiceURI || voice.name);
    return voice;
}

function speakNpcSpanishLocally(phrase, npc, gender, identity, onError = null, onStart = null) {
    const synth = window.speechSynthesis;
    const Utterance = window.SpeechSynthesisUtterance;
    if (!synth || typeof Utterance !== 'function') return false;
    const preset = NPC_AVATAR_PRESETS[npc?.npcId] || {};
    const isChild = preset.voiceAge === 'child' || npc?.quest?.voiceAge === 'child';
    const isElder = preset.voiceAge === 'elder' || npc?.quest?.voiceAge === 'elder';
    const voices = synth.getVoices();
    const voice = selectSpanishTtsVoice(gender, identity, voices)
        || voices.find(v => v.lang?.toLowerCase().startsWith('es'))
        || null;
    const hasGenderVoice = Boolean(voice && voiceGenderFromName(voice) === gender);
    const profileOffset = ((voiceProfileIndex(identity) * 17 + 5) % 53) - 26;
    const genderPitch = hasGenderVoice ? (gender === 'female' ? 1.04 : 0.94) : (gender === 'female' ? 1.18 : 0.84);
    const agePitch = isChild ? 0.34 : isElder && gender === 'female' ? -0.06 : 0;
    const utterance = new Utterance(phrase);
    utterance.lang = voice?.lang || 'es-ES';
    if (voice) utterance.voice = voice;
    utterance.pitch = THREE.MathUtils.clamp(genderPitch + agePitch + profileOffset * 0.0015, 0.72, 1.5);
    utterance.rate = THREE.MathUtils.clamp(isElder ? 0.9 : isChild ? 1.04 : 0.96, 0.8, 1.1);
    if (typeof onError === 'function') utterance.onerror = onError;
    if (typeof onStart === 'function') utterance.onstart = onStart;
    try {
        synth.cancel();
        const resumeResult = synth.resume?.();
        resumeResult?.catch?.(() => {});
        synth.speak(utterance);
        return true;
    } catch {
        return false;
    }
}

function playNpcAudio(audio, requestId, onFailure, timeoutMs = 3500) {
    if (requestId !== npcSpeechRequestId) return;
    window.clearTimeout(activeNpcFallbackTimer);
    if (activeNpcAudio && activeNpcAudio !== audio) {
        activeNpcAudio.pause();
        activeNpcAudio.currentTime = 0;
    }
    window.speechSynthesis?.cancel();
    activeNpcAudio = audio;
    audio.volume = 0.96;
    let failed = false;
    const fail = () => {
        if (failed || requestId !== npcSpeechRequestId || activeNpcAudio !== audio) return;
        failed = true;
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
        audio.onerror = null;
        audio.onplaying = null;
        audio.onended = null;
        audio.pause();
        activeNpcAudio = null;
        onFailure?.();
    };
    audio.onerror = fail;
    audio.onplaying = () => {
        if (requestId !== npcSpeechRequestId || activeNpcAudio !== audio) return;
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
    };
    audio.onended = () => {
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
        audio.onerror = null;
        if (activeNpcAudio === audio) activeNpcAudio = null;
    };
    if (timeoutMs > 0) activeNpcFallbackTimer = window.setTimeout(fail, timeoutMs);
    try {
        audio.play()?.catch(fail);
    } catch {
        fail();
    }
}

function speakNpcSpanish(text, npc, requestId = null) {
    const phrase = String(text || '').trim();
    if (!phrase || muted) return;
    if (requestId === null) requestId = ++npcSpeechRequestId;
    if (requestId !== npcSpeechRequestId) return;

    const preset = NPC_AVATAR_PRESETS[npc?.npcId] || {};
    const isInes = isInesCharacter(npc);
    const gender = isInes ? 'female' : npc?.voiceGender || npc?.quest?.voiceGender || preset.gender || voiceGenderFromName(npc?.quest?.npc) || 'female';
    const identity = isInes ? INES_VOICE_ID : String(npc?.npcId || npc?.quest?.id || npc?.quest?.npc || 'neighbor');

    window.clearTimeout(activeNpcFallbackTimer);
    activeNpcFallbackTimer = 0;
    window.speechSynthesis?.cancel();
    if (activeNpcAudio) {
        activeNpcAudio.pause();
        activeNpcAudio.currentTime = 0;
        activeNpcAudio = null;
    }

    const warnIfUnavailable = () => {
        if (requestId === npcSpeechRequestId && !npcVoiceWarnings.has(identity)) {
            npcVoiceWarnings.add(identity);
            toast(`No se pudo iniciar el audio de ${npc?.quest?.npc || 'este vecino'} en el navegador.`);
        }
    };
    const started = speakNpcSpanishLocally(phrase, npc, gender, identity, warnIfUnavailable, () => {
        if (requestId === npcSpeechRequestId) {
            window.clearTimeout(activeNpcFallbackTimer);
            activeNpcFallbackTimer = 0;
        }
    });
    if (!started) warnIfUnavailable();
}


function playNpcAudio(audio, requestId, onFailure, timeoutMs = 3500) {
    if (requestId !== npcSpeechRequestId) return;
    window.clearTimeout(activeNpcFallbackTimer);
    if (activeNpcAudio && activeNpcAudio !== audio) {
        activeNpcAudio.pause();
        activeNpcAudio.currentTime = 0;
    }
    window.speechSynthesis?.cancel();
    activeNpcAudio = audio;
    audio.volume = Math.max(0, Math.min(1, 0.96));
    let failed = false;
    const fail = () => {
        if (failed || requestId !== npcSpeechRequestId || activeNpcAudio !== audio) return;
        failed = true;
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
        audio.onerror = null;
        audio.onplaying = null;
        audio.onended = null;
        audio.pause();
        activeNpcAudio = null;
        onFailure?.();
    };
    audio.onerror = fail;
    audio.onplaying = () => {
        if (requestId !== npcSpeechRequestId || activeNpcAudio !== audio) return;
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
    };
    audio.onended = () => {
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
        audio.onerror = null;
        if (activeNpcAudio === audio) activeNpcAudio = null;
    };
    if (timeoutMs > 0) activeNpcFallbackTimer = window.setTimeout(fail, timeoutMs);
    try {
        audio.play()?.catch(fail);
    } catch {
        fail();
    }
}

function speakNpcSpanish(text, npc, requestId = null) {
    const phrase = String(text || '').trim();
    if (!phrase || muted) return;
    if (requestId === null) requestId = ++npcSpeechRequestId;
    if (requestId !== npcSpeechRequestId) return;

    const preset = NPC_AVATAR_PRESETS[npc?.npcId] || {};
    const isInes = isInesCharacter(npc);
    const gender = isInes ? 'female' : npc?.voiceGender || npc?.quest?.voiceGender || preset.gender || voiceGenderFromName(npc?.quest?.npc) || 'female';
    const identity = isInes ? INES_VOICE_ID : String(npc?.npcId || npc?.quest?.id || npc?.quest?.npc || 'neighbor');
    const child = preset.voiceAge === 'child' || npc?.quest?.voiceAge === 'child';
    const elder = preset.voiceAge === 'elder' || npc?.quest?.voiceAge === 'elder';
    const profileOffset = ((voiceProfileIndex(identity) * 17 + 5) % 53) - 26;
    const playbackRate = THREE.MathUtils.clamp((elder ? 0.94 : child ? 1.02 : 1) + profileOffset * 0.002, 0.88, 1.08);

    window.clearTimeout(activeNpcFallbackTimer);
    activeNpcFallbackTimer = 0;
    window.speechSynthesis?.cancel();
    if (activeNpcAudio) {
        activeNpcAudio.pause();
        activeNpcAudio.currentTime = 0;
        activeNpcAudio = null;
    }

    const startLocalFallback = () => {
        if (requestId !== npcSpeechRequestId || muted) return;
        const warnIfUnavailable = () => {
            if (requestId === npcSpeechRequestId && !npcVoiceWarnings.has(identity)) {
                npcVoiceWarnings.add(identity);
                toast(`No se pudo iniciar el audio de ${npc?.quest?.npc || 'este vecino'} en el navegador.`);
            }
        };
        const started = speakNpcSpanishLocally(phrase, npc, gender, identity, warnIfUnavailable, () => {
            if (requestId === npcSpeechRequestId) {
                window.clearTimeout(activeNpcFallbackTimer);
                activeNpcFallbackTimer = 0;
            }
        }, isInes);
        if (!started) warnIfUnavailable();
    };

    let remoteVoiceAttempts = 0;
    const remoteVoicePoolSize = isInes
        ? Math.min(2, (REMOTE_SPANISH_VOICE_POOLS[gender] || REMOTE_SPANISH_VOICE_POOLS.female).length)
        : (REMOTE_SPANISH_VOICE_POOLS[gender] || REMOTE_SPANISH_VOICE_POOLS.female).length;
    const startStreamedVoice = () => {
        if (requestId !== npcSpeechRequestId || muted) return;
        window.clearTimeout(activeNpcFallbackTimer);
        activeNpcFallbackTimer = 0;
        const endpoint = new URL('https://api.streamelements.com/kappa/v2/speech');
        endpoint.searchParams.set('voice', selectRemoteSpanishVoice(gender, identity, remoteVoiceAttempts));
        endpoint.searchParams.set('text', phrase);
        remoteVoiceAttempts++;
        const audio = new Audio(endpoint.toString());
        audio.preload = 'auto';
        audio.playbackRate = playbackRate;
        playNpcAudio(audio, requestId, () => {
            if (remoteVoiceAttempts < remoteVoicePoolSize) startStreamedVoice();
            else startLocalFallback();
        }, isInes ? 4000 : 2200);
    };

    const recordedPath = findInesRecordedFallback(phrase, npc);
    if (recordedPath) {
        const recordedAudio = new Audio(recordedPath);
        recordedAudio.preload = 'auto';
        playNpcAudio(recordedAudio, requestId, startStreamedVoice, 10000);
        return;
    }

    // Prefer the explicitly gendered Spanish voice pool; only use browser voices
    // after every streamed option fails, and then only if its name matches gender.
    startStreamedVoice();
}

// ---------- UI helpers ----------
function line(pair) {
    const el = document.createElement('div');
    el.className = 'line';
    const es = document.createElement('span');
    es.className = 'es';
    es.textContent = pair.es;
    const en = document.createElement('span');
    en.className = 'en';
    en.textContent = pair.en;
    const copy = document.createElement('div');
    copy.className = 'quest-copy';
    copy.append(es, en);
    el.appendChild(copy);
    if (showTranslation) el.classList.add('show');
    el.onclick = () => el.classList.toggle('show');
    return el;
}

function isQuestUnlocked(quest) {
    if (!quest?.optional || !quest.unlockAfter) return true;
    const prerequisiteIndex = content.quests.findIndex(item => item.id === quest.unlockAfter);
    return prerequisiteIndex < 0 || done.has(prerequisiteIndex);
}

function previousMainQuestIndex(index) {
    for (let previous = index - 1; previous >= 0; previous--) {
        if (!content.quests[previous].optional) return previous;
    }
    return -1;
}

function storyStageForProgress(mainDone, mainTotal) {
    if (mainTotal <= 0) return 0;
    return Math.min(STORY_PRESSURE_STAGES.length - 1, Math.floor(mainDone / mainTotal * STORY_PRESSURE_STAGES.length));
}

function renderQuests() {
    const list = $('quests');
    const mainQuests = content.quests.filter(quest => !quest.optional);
    const mainDone = content.quests.reduce((count, quest, index) => count + (!quest.optional && done.has(index) ? 1 : 0), 0);
    const totalDone = content.quests.reduce((count, quest, index) => count + (done.has(index) ? 1 : 0), 0);
    const nextIndex = content.quests.findIndex((quest, index) => !quest.optional && !done.has(index));
    const threatStage = storyStageForProgress(totalDone, content.quests.length);
    list.replaceChildren();
    list.classList.toggle('collapsed', !questListExpanded);

    const toolbar = document.createElement('div');
    toolbar.className = 'quest-toolbar';
    const heading = document.createElement('button');
    heading.type = 'button';
    heading.className = 'quest-panel-title';
    heading.textContent = `AVENTURA · ${mainDone}/${mainQuests.length}`;
    heading.title = 'Volver al objetivo actual';
    heading.setAttribute('aria-label', 'Volver al objetivo actual');
    heading.onclick = () => list.scrollTo({ top: 0, behavior: 'smooth' });
    const toggleHistory = document.createElement('button');
    toggleHistory.type = 'button';
    toggleHistory.className = 'quest-toggle-button';
    toggleHistory.textContent = questListExpanded ? 'Ocultar tareas ▲' : 'Ver tareas ▼';
    toggleHistory.setAttribute('aria-controls', 'questHistory');
    toggleHistory.setAttribute('aria-expanded', String(questListExpanded));
    toggleHistory.setAttribute('aria-label', questListExpanded ? 'Ocultar el resto de las misiones' : 'Mostrar el resto de las misiones');
    toggleHistory.onclick = () => {
        questListExpanded = !questListExpanded;
        renderQuests();
        if (!questListExpanded) list.scrollTop = 0;
    };
    const scrollControls = document.createElement('div');
    scrollControls.className = 'quest-scroll-controls';
    const scrollUp = document.createElement('button');
    scrollUp.type = 'button';
    scrollUp.className = 'quest-scroll-button';
    scrollUp.textContent = '↑';
    scrollUp.setAttribute('aria-label', 'Subir por la lista de misiones');
    scrollUp.onclick = () => list.scrollBy({ top: -240, behavior: 'smooth' });
    const scrollDown = document.createElement('button');
    scrollDown.type = 'button';
    scrollDown.className = 'quest-scroll-button';
    scrollDown.textContent = '↓';
    scrollDown.setAttribute('aria-label', 'Bajar por la lista de misiones');
    scrollDown.onclick = () => list.scrollBy({ top: 240, behavior: 'smooth' });
    scrollControls.append(scrollUp, scrollDown);
    toolbar.append(heading, toggleHistory, scrollControls);
    list.appendChild(toolbar);

    const progress = document.createElement('div');
    progress.className = 'team-progress';
    if (nextIndex < 0) {
        progress.innerHTML = '<span class="team-progress-label">RUTA PRINCIPAL</span><strong>¡Los dos pueblos están conectados!</strong>';
    } else {
        const next = content.quests[nextIndex];
        const estimate = document.createElement('small');
        estimate.className = 'campaign-estimate';
        estimate.textContent = '⏳ Aventura principal · 2–3 h aprox. explorando y completando retos';
        const label = document.createElement('span');
        label.className = 'team-progress-label';
        label.textContent = `SIGUIENTE · RETO ${next.level || nextIndex + 1}`;
        const title = document.createElement('strong');
        title.textContent = `${next.icon || '⭐'} ${next.npc}`;
        const zone = document.createElement('small');
        zone.textContent = `Busca a ${next.npc} · ${next.zone || 'Pueblo'}`;
        const objective = document.createElement('p');
        objective.className = 'team-progress-objective';
        objective.textContent = next.objective.es;
        const threat = document.createElement('small');
        threat.className = 'story-pressure';
        threat.textContent = `☁ AMENAZA · ${STORY_PRESSURE_STAGES[threatStage].label}`;
        const track = document.createElement('span');
        track.className = 'team-progress-track';
        track.setAttribute('role', 'progressbar');
        track.setAttribute('aria-label', 'Progreso compartido de la ruta principal');
        track.setAttribute('aria-valuemin', '0');
        track.setAttribute('aria-valuemax', String(mainQuests.length));
        track.setAttribute('aria-valuenow', String(mainDone));
        const fill = document.createElement('span');
        fill.style.width = `${mainQuests.length ? mainDone / mainQuests.length * 100 : 0}%`;
        track.appendChild(fill);
        progress.append(estimate, label, title, zone, objective, threat, track);
    }
    list.appendChild(progress);

    const history = document.createElement('div');
    history.id = 'questHistory';
    history.className = 'quest-history';
    history.hidden = !questListExpanded;
    const scrollHint = document.createElement('small');
    scrollHint.className = 'quest-scroll-hint';
    scrollHint.textContent = 'El objetivo actual aparece arriba. Aquí puedes consultar el resto de las misiones.';
    history.appendChild(scrollHint);

    content.quests.forEach((quest, index) => {
        const row = line(quest.objective);
        row.classList.add('quest-row');
        const available = quest.optional ? isQuestUnlocked(quest) : index === nextIndex;
        const status = done.has(index) ? 'done' : available ? 'active' : 'locked';
        const icon = document.createElement('span');
        icon.className = 'quest-icon';
        icon.textContent = status === 'done' ? '✅' : status === 'locked' ? '🔒' : (quest.optional ? '🌿' : (quest.icon || '⭐'));
        row.prepend(icon);
        if (status === 'done') row.classList.add('done');
        const meta = document.createElement('small');
        meta.className = `quest-meta ${status}`;
        let milestone;
        if (status === 'done') milestone = 'Completado';
        else if (status === 'active') milestone = quest.optional ? 'Misión secundaria opcional' : 'Disponible ahora';
        else if (quest.optional) milestone = `Secundaria tras ${content.quests.find(item => item.id === quest.unlockAfter)?.npc || 'el reto previo'}`;
        else milestone = `Tras ${content.quests[previousMainQuestIndex(index)]?.npc || 'el reto anterior'}`;
        meta.textContent = `Reto ${quest.level || index + 1} · ${quest.zone || quest.npc} · ${milestone}`;
        row.querySelector('.quest-copy').appendChild(meta);
        history.appendChild(row);
    });
    list.appendChild(history);

    for (const npc of npcs) {
        const available = npc.quest.optional ? isQuestUnlocked(npc.quest) : npc.index === nextIndex;
        const status = done.has(npc.index) ? 'done' : available ? 'active' : 'locked';
        if (npc.questStatus === status) continue;
        clearSprite(npc.marker);
        const markerStyle = status === 'done'
            ? ['✓', '#e9f3df', '#6a9a4a']
            : status === 'locked'
                ? ['🔒', '#e5e4de', '#8b8c83']
                : [npc.quest.optional ? '🌿' : (npc.quest.icon || '⭐'), '#fff9e9', '#d28a45'];
        npc.marker = makeQuestMarker(...markerStyle);
        const position = npc.handle.position;
        npc.marker.position.set(position.x, position.y + npc.markerY, position.z);
        scene.add(npc.marker);
        npc.questStatus = status;
    }
}

function toast(text) {
    $('toast').textContent = text;
    $('toast').classList.add('on');
    setTimeout(() => $('toast').classList.remove('on'), 3000);
}

function saveJournal() {
    try {
        localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(journalEntries.slice(0, 80)));
    } catch (error) {
        console.warn('No se pudo guardar el diario de aprendizaje.', error);
    }
    const count = $('journalCount');
    if (count) count.textContent = String(journalEntries.length);
}

function renderJournal() {
    const list = $('diaryEntries');
    if (!list) return;
    list.replaceChildren();
    $('diaryCount').textContent = `${journalEntries.length} ${journalEntries.length === 1 ? 'conversación guardada' : 'conversaciones guardadas'}`;
    if (!journalEntries.length) {
        const empty = document.createElement('p');
        empty.className = 'journal-empty';
        empty.textContent = 'Tu diario empieza con la próxima conversación. Habla con un vecino y guarda tus respuestas, pistas y avances para repasarlos aquí.';
        list.appendChild(empty);
        return;
    }
    for (const entry of journalEntries) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'journal-entry';
        button.dataset.journalId = entry.id;
        const icon = document.createElement('span');
        icon.className = 'journal-entry-icon';
        icon.textContent = entry.icon;
        const copy = document.createElement('span');
        copy.className = 'journal-entry-copy';
        const title = document.createElement('strong');
        title.textContent = entry.npc;
        const details = document.createElement('span');
        const date = new Date(entry.updatedAt);
        const dateText = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
        details.textContent = `Reto ${entry.level || '—'} · ${entry.replies.length} ${entry.replies.length === 1 ? 'respuesta' : 'respuestas'}${dateText ? ` · ${dateText}` : ''}`;
        const grammar = document.createElement('span');
        grammar.className = 'journal-entry-grammar';
        grammar.textContent = entry.grammar;
        copy.append(title, details, grammar);
        const outcome = document.createElement('span');
        outcome.className = `journal-outcome${entry.completed ? ' complete' : ''}`;
        outcome.textContent = entry.outcome;
        button.append(icon, copy, outcome);
        list.appendChild(button);
    }
}

function openDiary() {
    if (!player) return;
    renderJournal();
    $('diaryListView').hidden = false;
    $('diaryReview').hidden = true;
    $('diary').hidden = false;
    $('diaryBtn').setAttribute('aria-expanded', 'true');
    player.pause();
}

function stopJournalPlayback() {
    window.speechSynthesis?.cancel();
    journalAudioPlaying = false;
    const button = $('diaryReplay');
    if (button) button.textContent = '▶ Escuchar frases';
}

function replayJournalPhrases() {
    if (!window.speechSynthesis || !reviewedJournalEntry) {
        toast('El audio de repaso no está disponible en este navegador.');
        return;
    }
    if (journalAudioPlaying) {
        stopJournalPlayback();
        return;
    }
    const phrases = [...document.querySelectorAll('#diaryPhraseList .journal-phrase-es .es')].map(el => el.textContent).filter(Boolean);
    if (!phrases.length) return;
    window.speechSynthesis.cancel();
    journalAudioPlaying = true;
    $('diaryReplay').textContent = '■ Detener repaso';
    let index = 0;
    const speakNext = () => {
        if (!journalAudioPlaying) return;
        if (index >= phrases.length) {
            journalAudioPlaying = false;
            $('diaryReplay').textContent = '▶ Escuchar frases';
            return;
        }
        const utterance = new SpeechSynthesisUtterance(phrases[index++]);
        utterance.lang = 'es-ES';
        const voice = window.speechSynthesis.getVoices().find(item => item.lang?.toLowerCase().startsWith('es'));
        if (voice) utterance.voice = voice;
        utterance.onend = () => setTimeout(speakNext, 550);
        utterance.onerror = speakNext;
        window.speechSynthesis.speak(utterance);
    };
    speakNext();
}

function openJournalEntry(entryId) {
    const entry = journalEntries.find(item => item.id === entryId);
    if (!entry) return;
    stopJournalPlayback();
    reviewedJournalEntry = entry;
    $('diaryListView').hidden = true;
    $('diaryReview').hidden = false;
    $('diaryReviewTitle').textContent = `${entry.icon} ${entry.npc}`;
    $('diaryReviewGrammar').textContent = `Enfoque gramatical · ${entry.grammar}`;
    $('diaryReviewOutcome').textContent = `${entry.outcome} · ${entry.hints.length} ${entry.hints.length === 1 ? 'pista usada' : 'pistas usadas'}`;

    const transcript = $('diaryTranscript');
    transcript.replaceChildren();
    if (!entry.transcript.length) {
        const empty = document.createElement('p');
        empty.className = 'journal-empty';
        empty.textContent = 'Esta conversación no contiene frases guardadas.';
        transcript.appendChild(empty);
    }
    for (const record of entry.transcript) {
        const row = document.createElement('article');
        row.className = `journal-transcript-row ${record.type === 'player' ? 'learner' : ''}`;
        const speaker = document.createElement('span');
        speaker.className = 'journal-speaker';
        speaker.textContent = record.speaker || (record.type === 'player' ? 'Tú' : entry.npc);
        const phrase = line({ es: record.es, en: record.en });
        phrase.classList.add('journal-transcript-line');
        row.append(speaker, phrase);
        transcript.appendChild(row);
    }

    const phraseList = $('diaryPhraseList');
    phraseList.replaceChildren();
    const usefulTypes = new Set(['greeting', 'hint', 'success', 'player']);
    const seenPhrases = new Set();
    const useful = entry.transcript.filter(record => usefulTypes.has(record.type) && record.es.trim()).filter(record => {
        const key = record.es.trim().toLocaleLowerCase();
        if (seenPhrases.has(key)) return false;
        seenPhrases.add(key);
        return true;
    });
    for (const record of useful) {
        const card = document.createElement('div');
        card.className = 'journal-phrase';
        const label = document.createElement('span');
        label.className = 'journal-phrase-label';
        label.textContent = record.type === 'player' ? 'TU RESPUESTA' : record.type === 'hint' ? 'PISTA' : 'FRASE DEL VECINO';
        const phrase = line({ es: record.es, en: record.en });
        phrase.classList.add('journal-phrase-es');
        card.append(label, phrase);
        phraseList.appendChild(card);
    }
    if (!useful.length) {
        const empty = document.createElement('p');
        empty.className = 'journal-empty';
        empty.textContent = 'No hay frases para repasar todavía.';
        phraseList.appendChild(empty);
    }
    $('diaryReplay').disabled = !useful.length || !('speechSynthesis' in window);
    $('diaryReplay').textContent = '▶ Escuchar frases';
    $('diaryHintSummary').textContent = entry.hints.length
        ? entry.hints.map((hint, index) => `${index + 1}. ${hint.es}`).join('  ·  ')
        : 'No se usaron pistas en esta conversación.';
}

function closeDiary() {
    stopJournalPlayback();
    $('diary').hidden = true;
    $('diaryBtn').setAttribute('aria-expanded', 'false');
    reviewedJournalEntry = null;
    player?.start();
}

function saveDiscoveredWords() {
    try {
        localStorage.setItem(VOCAB_STORAGE_KEY, JSON.stringify([...discoveredWords]));
    } catch (error) {
        console.warn('No se pudo guardar el vocabulario compartido.', error);
    }
}

function saveWordFinders() {
    try {
        localStorage.setItem(WORD_FINDERS_STORAGE_KEY, JSON.stringify(Object.fromEntries(wordFoundBy)));
    } catch (error) {
        console.warn('No se pudo guardar quién encontró cada palabra.', error);
    }
}

function renderVocabulary() {
    const list = $('vocabList');
    list.replaceChildren();
    $('vocabCount').textContent = `${discoveredWords.size}/${WORD_DISCOVERIES.length}`;
    $('vocabProgress').textContent = `${discoveredWords.size} de ${WORD_DISCOVERIES.length} palabras encontradas`;
    if (!discoveredWords.size) {
        const empty = document.createElement('p');
        empty.className = 'vocab-empty';
        empty.textContent = 'Todavía no hay palabras en el libro del equipo. ¡Sigue los símbolos «?» por la plaza, el sendero y el Valle para descubrir vocabulario nuevo!';
        list.appendChild(empty);
        return;
    }
    for (const item of WORD_DISCOVERIES) {
        if (!discoveredWords.has(item.id)) continue;
        const entry = document.createElement('article');
        entry.className = 'vocab-entry';
        const icon = document.createElement('span');
        icon.className = 'vocab-icon';
        icon.textContent = item.icon;
        const copy = document.createElement('div');
        copy.className = 'vocab-copy';
        const word = document.createElement('strong');
        word.className = 'vocab-word';
        word.textContent = item.word;
        const example = document.createElement('p');
        example.className = 'vocab-example';
        example.textContent = item.example.es;
        const credit = document.createElement('p');
        credit.className = 'vocab-credit';
        credit.textContent = wordFoundBy.has(item.id) ? `La encontró ${wordFoundBy.get(item.id)} · aporte a la plaza` : 'Descubrimiento anterior';
        const english = document.createElement('p');
        english.className = 'vocab-english';
        english.textContent = `${item.en} · ${item.example.en}`;
        english.hidden = !wordbookTranslationsVisible;
        copy.append(word, credit, example, english);
        entry.append(icon, copy);
        list.appendChild(entry);
    }
}

function openWordDiscovery(item) {
    if (!player) return;
    player.pause();
    const isNew = !discoveredWords.has(item.id);
    const isNewContribution = !wordFoundBy.has(item.id);
    if (isNew) {
        discoveredWords.add(item.id);
        saveDiscoveredWords();
    }
    updateDiscoveryVisibility();
    if (isNewContribution) {
        wordFoundBy.set(item.id, net.name);
        saveWordFinders();
        net.discoverWord(item.id, playerPosArray());
    }
    if (isNew || isNewContribution) renderVocabulary();
    $('discoveryEyebrow').textContent = isNewContribution ? 'APORTE PARA LA PLAZA' : (isNew ? 'NUEVA PALABRA' : 'REPASO RÁPIDO');
    $('discoveryIcon').textContent = item.icon;
    $('discoveryWord').textContent = item.word;
    $('discoveryExample').textContent = item.example.es;
    $('discoveryCredit').textContent = isNewContribution
        ? `¡${net.name} la encontró! Tu hallazgo ya suma al vocabulario compartido.`
        : `La encontró ${wordFoundBy.get(item.id) || 'alguien del equipo'} · ya cuenta para el equipo.`;
    $('discoveryEnglish').textContent = `${item.en} · ${item.example.en}`;
    $('discoveryEnglish').hidden = true;
    $('discoveryTranslation').textContent = 'Ver inglés';
    $('discoveryTranslation').setAttribute('aria-pressed', 'false');
    $('wordDiscovery').hidden = false;
    $('closeWordDiscovery').focus();
}

function closeWordDiscovery() {
    $('wordDiscovery').hidden = true;
    player?.start();
}

function openWordbook() {
    if (!player) return;
    renderVocabulary();
    $('wordbook').hidden = false;
    $('bookBtn').setAttribute('aria-expanded', 'true');
    player.pause();
}

function closeWordbook() {
    $('wordbook').hidden = true;
    $('bookBtn').setAttribute('aria-expanded', 'false');
    player?.start();
}

function completeQuest(index, playerName = '', announce = true) {
    if (!Number.isInteger(index) || index < 0 || index >= content.quests.length || done.has(index)) return;
    done.add(index);
    questListExpanded = false;
    updateDiscoveryVisibility();
    const threatStageChanged = syncEraserApproach();
    updateSharedCharacterVisibility();
    renderQuests();
    if (!announce) return;
    playSuccess();
    const quest = content.quests[index];
    toast(quest.optional
        ? (playerName ? `¡${playerName} completó la misión secundaria de ${quest.npc}!` : `¡Misión secundaria completada: ${quest.npc}!`)
        : (playerName ? `¡${playerName} completó la misión de ${quest.npc}!` : `¡Misión del equipo completada: ${quest.npc}!`));
    if (threatStageChanged) {
        const stageAlert = STORY_PRESSURE_STAGES[storyPressureStage]?.alert;
        if (stageAlert) window.setTimeout(() => toast(stageAlert), 2200);
    }
    const mainTotal = content.quests.filter(item => !item.optional).length;
    const mainDone = content.quests.reduce((count, item, questIndex) => count + (!item.optional && done.has(questIndex) ? 1 : 0), 0);
    if (mainTotal > 0 && mainDone === mainTotal) {
        toast('¡Lo lograste! La Gran Borradora ha sido vencida y los dos pueblos están a salvo. 🎉');
        if (!quest.optional) {
            epilogueUnlocked = true;
            queueEpilogueAfterStory($('dialog').hidden ? 900 : 4200);
        }
    }
}

function mergeSharedQuestProgress(progress, playerName = '', announce = false) {
    if (!progress || typeof progress !== 'object') return;
    const indexes = new Set();
    const ids = [
        ...(Array.isArray(progress.completedQuestIds) ? progress.completedQuestIds : []),
        ...(typeof progress.questId === 'string' ? [progress.questId] : [])
    ];
    for (const questId of ids) {
        const index = content.quests.findIndex(quest => quest.id === questId);
        if (index >= 0) indexes.add(index);
    }
    if (!indexes.size && Array.isArray(progress.completedQuests)) {
        progress.completedQuests.forEach(index => {
            if (Number.isInteger(index) && index >= 0 && index < content.quests.length) indexes.add(index);
        });
    }
    if (!indexes.size && Number.isInteger(progress.questIndex)) {
        indexes.add(progress.questIndex);
    }
    indexes.forEach(index => completeQuest(index, playerName, announce));
}

// ---------- Dialogue ----------
let activeNpc = null;
let activeJournalEntry = null;
const hintLevels = new Map();
const answerAttempts = new Map();
let speechRecognition = null;
let speechListening = false;
let speechBaseText = '';
let speechTranscript = '';
let speechAlternatives = [];
let speechFinalSegments = [];
let speechInterimSegments = [];
let speechCandidateSegments = [];
let speechSilenceTimer = 0;
let submitAfterSpeechStop = false;
let speechResponseCaptured = false;
let speechInputUnavailable = false;
let responseSource = 'typed';
let activityComplete = false;
let activityStep = 0;
let activityFeedback = '';
let voiceErrorActive = false;
let voiceStatusTimer = 0;

function joinSpeechSegments(segments) {
    const joined = [];
    const wordKey = word => normalizeVoicePhrase(word).replace(/\s+/g, '');
    for (const segment of segments) {
        const words = String(segment || '').trim().split(/\s+/).filter(Boolean);
        if (!words.length) continue;
        let overlap = Math.min(6, joined.length, words.length);
        while (overlap > 0) {
            const same = joined.slice(-overlap).every((word, index) => wordKey(word) === wordKey(words[index]));
            if (same) break;
            overlap--;
        }
        joined.push(...words.slice(overlap));
    }
    return joined.join(' ');
}

function correctQuestSpeechRecognition(text, quest) {
    const vocabulary = (quest?.vocabulary || []).map(normalizeVoicePhrase);
    if (!vocabulary.includes('revelar')) return text;
    const normalized = normalizeVoicePhrase(text);
    if (!/\b(?:tinta|frasco|marca|marcas|pagina|pergamino)\b/.test(normalized)) return text;
    return String(text).replace(/\b(?:bailar|vebalar|bebalar|rebalar)\b/gi, 'revelar');
}

function scoreSpeechHypothesis(text, quest) {
    const requirements = quest?.requirements || {};
    const phrases = [
        ...(Array.isArray(quest?.vocabulary) ? quest.vocabulary : []),
        ...(Array.isArray(quest?.accept) ? quest.accept : []),
        ...(requirements.all || []).flatMap(phrase => Array.isArray(phrase) ? phrase : [phrase]),
        ...(requirements.any || []).flatMap(group => Array.isArray(group) ? group : [group])
    ];
    const targetWords = new Set(phrases.flatMap(phrase => normalizeVoicePhrase(phrase).split(/\s+/))
        .filter(word => word.length >= 4 && !['para', 'pero', 'esta', 'donde', 'tiene', 'unos', 'unas'].includes(word)));
    const heardWords = new Set(normalizeVoicePhrase(text).split(/\s+/).filter(Boolean));
    let score = 0;
    for (const word of targetWords) if (heardWords.has(word)) score++;
    return score;
}

function setVoiceStatus(text, listening = false) {
    $('voiceStatus').textContent = text;
    $('voiceStatus').classList.toggle('recording', listening);
    $('micBtn').classList.toggle('listening', listening);
    $('micBtn').setAttribute('aria-pressed', String(listening));
}

function personalizePlayerReference(text) {
    const isFemale = selectedAvatar.gender === 'female';
    const forms = {
        '{{playerExplorer}}': isFemale ? 'Exploradora' : 'Explorador',
        '{{playerWelcome}}': isFemale ? 'Bienvenida' : 'Bienvenido',
        '{{playerTraveler}}': isFemale ? 'La viajera' : 'El viajero'
    };
    return Object.entries(forms).reduce((result, [token, value]) => result.replaceAll(token, value), String(text || ''));
}

function npcSay(pair, kind = 'villager') {
    const adaptedPair = { ...pair, es: personalizePlayerReference(pair.es) };
    if (activeJournalEntry) {
        activeJournalEntry.transcript.push({
            type: kind,
            speaker: kind === 'hint' ? 'Pista' : (activeNpc?.quest.npc || 'Vecino'),
            es: String(adaptedPair.es || '').slice(0, 500),
            en: String(adaptedPair.en || '').slice(0, 500)
        });
        activeJournalEntry.updatedAt = Date.now();
        saveJournal();
    }
    const message = document.createElement('div');
    message.className = 'dialog-message npc';
    const speaker = document.createElement('span');
    speaker.className = 'dialog-speaker';
    speaker.textContent = activeNpc?.quest.npc || 'Vecino';
    const copy = line(adaptedPair);
    copy.classList.add('dialog-line');
    message.append(speaker, copy);
    $('log').appendChild(message);
    $('log').scrollTop = $('log').scrollHeight;
    speakNpcSpanish(adaptedPair.es, activeNpc);
}

function renderQuestActivity() {
    const panel = $('questActivity');
    const activity = activeNpc?.quest.activity;
    panel.replaceChildren();
    panel.hidden = !activity;
    if (!activity) return;

    const title = document.createElement('strong');
    title.className = 'quest-activity-title';
    title.textContent = personalizePlayerReference(activity.title || 'Tarea de la tienda');
    const prompt = document.createElement('p');
    prompt.className = 'quest-activity-prompt';
    prompt.textContent = personalizePlayerReference(activity.prompt || 'Completa esta tarea para continuar.');
    const options = document.createElement('div');
    options.className = 'quest-activity-options';
    const sequence = Array.isArray(activity.sequence) ? activity.sequence : [];
    for (const choice of Array.isArray(activity.choices) ? activity.choices : []) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'quest-activity-choice';
        button.dataset.taskValue = String(choice.value);
        button.textContent = personalizePlayerReference(choice.label || String(choice.value));
        const completedStep = activity.type === 'sequence' ? sequence.indexOf(choice.value) : -1;
        if (completedStep >= 0 && completedStep < activityStep) button.classList.add('completed');
        button.disabled = activityComplete || (completedStep >= 0 && completedStep < activityStep);
        options.appendChild(button);
    }
    const status = document.createElement('p');
    status.className = `quest-activity-status${activityComplete ? ' complete' : ''}`;
    if (activityComplete) status.textContent = `✓ ${personalizePlayerReference(activity.completedText || 'Tarea completada. Continúa con tu respuesta.')}`;
    else if (activityFeedback) status.textContent = personalizePlayerReference(activityFeedback);
    else if (activity.type === 'sequence') status.textContent = `Paso ${Math.min(activityStep + 1, sequence.length)} de ${sequence.length}: elige el siguiente.`;
    else status.textContent = 'Elige una opción para completar la tarea.';
    panel.append(title, prompt, options, status);
}

function chooseQuestActivity(value) {
    const activity = activeNpc?.quest.activity;
    if (!activity || activityComplete) return;
    const choice = activity.choices?.find(option => String(option.value) === value);
    if (!choice) return;

    if (activity.type === 'sequence') {
        const sequence = Array.isArray(activity.sequence) ? activity.sequence : [];
        if (sequence[activityStep] === choice.value) {
            activityStep++;
            activityFeedback = '';
            activityComplete = activityStep >= sequence.length;
        } else {
            activityFeedback = personalizePlayerReference(activity.retryText || 'Ese paso no va todavía. Inténtalo de nuevo.');
        }
    } else if (choice.value === activity.answer) {
        activityComplete = true;
    } else {
        activityFeedback = personalizePlayerReference(activity.retryText || 'Esa opción no encaja. Prueba otra.');
    }

    if (activityComplete) {
        activityFeedback = '';
        setVoiceStatus('', false);
        renderQuestActivity();
        if (activity.success) npcSay(activity.success, 'task');
    } else {
        renderQuestActivity();
        if (activityFeedback) speakNpcSpanish(activityFeedback, activeNpc);
    }
}

function updateResponseMode(quest) {
    const guide = $('responseMode');
    const mode = quest?.responseMode;
    guide.hidden = !mode;
    if (mode === 'speak') {
        guide.textContent = speechInputUnavailable
            ? '🎙 Reto oral · el dictado no está disponible; escribe la respuesta para continuar.'
            : '🎙 Reto oral · pulsa el micrófono, habla en español y después envía.';
        $('answer').placeholder = speechInputUnavailable ? 'Escribe tu respuesta en español…' : 'Pulsa el micrófono y habla en español…';
    } else if (mode === 'type') {
        guide.textContent = '⌨️ Reto escrito · escribe o dicta tu respuesta en español; revisa la transcripción antes de enviar.';
        $('answer').placeholder = 'Escribe tu respuesta en español…';
    } else {
        $('answer').placeholder = 'Escribe tu respuesta en español…';
    }
}

function beginJournalEntry(npc) {
    const now = Date.now();
    const completed = done.has(npc.index);
    const entry = {
        id: `journal-${now}-${Math.random().toString(36).slice(2, 9)}`,
        questId: String(npc.quest.id || `quest-${npc.index}`),
        npc: npc.quest.npc,
        icon: npc.quest.icon || '💬',
        level: npc.quest.level || npc.index + 1,
        grammar: npc.quest.grammar || 'conversación',
        startedAt: now,
        updatedAt: now,
        outcome: completed ? 'Misión completada' : 'En curso',
        completed,
        replies: [],
        hints: [],
        transcript: []
    };
    activeJournalEntry = entry;
    journalEntries.unshift(entry);
    if (journalEntries.length > 80) journalEntries.length = 80;
    saveJournal();
}

function openDialog(npc) {
    if (npc.quest.optional && !isQuestUnlocked(npc.quest)) {
        const prerequisite = content.quests.find(item => item.id === npc.quest.unlockAfter);
        toast(`Esta misión secundaria se desbloquea tras ${prerequisite?.npc || 'el reto previo'}.`);
        return;
    }
    const previousIndex = npc.quest.optional ? -1 : previousMainQuestIndex(npc.index);
    if (previousIndex >= 0 && !done.has(previousIndex) && !done.has(npc.index)) {
        const previous = content.quests[previousIndex];
        toast(`Primero completa el reto ${previous.level || previousIndex + 1} de ${previous.npc}.`);
        return;
    }
    activeNpc = npc;
    beginJournalEntry(npc);
    player.pause();
    $('dialog').hidden = false;
    $('npcName').textContent = `${npc.quest.icon || '⭐'} ${npc.quest.npc}`;
    const vocabulary = npc.quest.vocabulary?.join(', ') || 'vocabulario del pueblo';
    $('dialogPrompt').textContent = `Reto ${npc.quest.level || npc.index + 1}/${content.quests.length} · ${npc.quest.zone || 'Pueblo'} · Gramática: ${npc.quest.grammar || 'conversación'} · Palabras: ${vocabulary}. Haz clic en una frase para traducirla.`;
    activityComplete = !npc.quest.activity || done.has(npc.index);
    activityStep = 0;
    activityFeedback = '';
    renderQuestActivity();
    updateResponseMode(npc.quest);
    responseSource = 'typed';
    speechTranscript = '';
    speechAlternatives = [];
    speechResponseCaptured = false;
    const usedHints = hintLevels.get(npc.index) || 0;
    const hintCount = npc.quest.hints?.length || 1;
    $('hintProgress').textContent = usedHints ? `Pistas usadas: ${usedHints}/${hintCount}` : 'Pide una pista cuando la necesites.';
    $('log').innerHTML = '';
    setVoiceStatus('', false);
    npcSay(done.has(npc.index) ? npc.quest.success : npc.quest.greeting, done.has(npc.index) ? 'success' : 'greeting');
    $('answer').value = '';
    if (npc.quest.responseMode === 'speak' && !speechInputUnavailable) $('micBtn').focus();
    else $('answer').focus();
}

function showQuestHint() {
    if (!activeNpc) return;
    const hints = activeNpc.quest.hints || [activeNpc.quest.hint].filter(Boolean);
    if (!hints.length) return;
    const previous = hintLevels.get(activeNpc.index) || 0;
    const hintIndex = Math.min(previous, hints.length - 1);
    const hint = hints[hintIndex];
    hintLevels.set(activeNpc.index, Math.min(previous + 1, hints.length));
    $('hintProgress').textContent = `Pista ${hintIndex + 1}/${hints.length} · ${hintIndex === hints.length - 1 ? 'ejemplo de respuesta' : 'siguiente pista más concreta'}`;
    if (activeJournalEntry) {
        activeJournalEntry.hints.push({ es: hint.es, en: hint.en });
        activeJournalEntry.outcome = activeJournalEntry.completed ? 'Misión completada' : 'En práctica';
        activeJournalEntry.updatedAt = Date.now();
        saveJournal();
    }
    npcSay({ es: `Pista ${hintIndex + 1}: ${hint.es}`, en: `Hint ${hintIndex + 1}: ${hint.en}` }, 'hint');
}

function closeDialog() {
    if (speechRecognition && speechListening) speechRecognition.abort();
    window.speechSynthesis?.cancel();
    speechListening = false;
    responseSource = 'typed';
    speechResponseCaptured = false;
    clearTimeout(voiceStatusTimer);
    voiceErrorActive = false;
    setVoiceStatus('', false);
    if (activeJournalEntry) {
        activeJournalEntry.updatedAt = Date.now();
        if (!activeJournalEntry.completed && activeJournalEntry.outcome === 'En curso') activeJournalEntry.outcome = 'Práctica guardada';
        saveJournal();
        activeJournalEntry = null;
    }
    $('dialog').hidden = true;
    activeNpc = null;
    player.start();
}

function submitAnswer() {
    if (speechListening && speechRecognition) {
        submitAfterSpeechStop = true;
        setVoiceStatus('Terminando dictado para guardar la respuesta…');
        speechRecognition.stop();
        return;
    }
    const text = $('answer').value.trim();
    if (!text || !activeNpc) return;
    const quest = activeNpc.quest;
    const requiredDiscoveries = [...(Array.isArray(quest.requiredDiscoveries) ? quest.requiredDiscoveries : []), quest.requiredDiscovery].filter(Boolean);
    const missingDiscoveries = requiredDiscoveries.filter(id => !discoveredWords.has(id));
    if (missingDiscoveries.length) {
        setVoiceStatus(quest.requiredDiscoveryHint || 'Encuentra primero los objetos que faltan y vuelve para continuar.', false);
        return;
    }
    if (quest.activity && !activityComplete) {
        setVoiceStatus('Completa primero la tarea de la tienda para continuar.', false);
        return;
    }
    if (quest.responseMode === 'speak' && !speechInputUnavailable && responseSource !== 'speech') {
        setVoiceStatus('Este reto requiere una respuesta hablada. Pulsa el micrófono y di tu frase.', false);
        return;
    }
    const answerWasSpoken = responseSource === 'speech';
    const answerOptions = answerWasSpoken ? [...new Set([text, ...speechAlternatives])] : [text];
    const acceptedSpokenOption = answerWasSpoken
        ? answerOptions.find(option => checkSpokenQuestAnswer(option, quest) === 'ok')
        : null;
    // Keep the transcript the player reviewed; ASR alternatives may help grading but never replace the recorded words.
    const answerText = text;
    const message = document.createElement('div');
    message.className = 'dialog-message player';
    const speaker = document.createElement('span');
    speaker.className = 'dialog-speaker';
    speaker.textContent = 'Tú';
    const bubbleLine = document.createElement('div');
    bubbleLine.className = 'dialog-player-line';
    const bubble = document.createElement('div');
    bubble.className = 'dialog-text';
    bubble.textContent = answerText;
    const replayButton = document.createElement('button');
    replayButton.type = 'button';
    replayButton.className = 'dialog-player-replay';
    replayButton.textContent = '🔊';
    replayButton.setAttribute('aria-label', 'Escuchar mi respuesta en español');
    replayButton.title = 'Escuchar mi respuesta en español';
    replayButton.disabled = !('speechSynthesis' in window);
    replayButton.onclick = () => speakSpanish(answerText);
    bubbleLine.append(bubble, replayButton);
    message.append(speaker, bubbleLine);
    $('log').appendChild(message);
    $('log').scrollTop = $('log').scrollHeight;
    $('answer').value = '';
    responseSource = 'typed';
    speechAlternatives = [];
    speechResponseCaptured = false;
    const result = answerWasSpoken
        ? acceptedSpokenOption ? 'ok' : checkSpokenQuestAnswer(answerText, quest)
        : checkQuestAnswer(answerText, quest);
    if (activeJournalEntry) {
        activeJournalEntry.replies.push(answerText);
        activeJournalEntry.transcript.push({ type: 'player', speaker: 'Tú', es: answerText, en: '' });
        activeJournalEntry.updatedAt = Date.now();
        if (!activeJournalEntry.completed) activeJournalEntry.outcome = result === 'ok' ? 'Misión completada' : 'En práctica';
        saveJournal();
    }
    if (result === 'english') {
        npcSay({ es: '¡Buen intento! Para esta aventura necesitamos practicar la respuesta en español. Puedes usar el botón de pistas.', en: 'Good try! For this adventure, let’s practice the answer in Spanish. You can use the hint button.' });
    } else if (result === 'miss') {
        const attempts = (answerAttempts.get(activeNpc.index) || 0) + 1;
        answerAttempts.set(activeNpc.index, attempts);
        if (attempts >= 2) {
            npcSay({ es: '¡Vas por buen camino! Revisemos el vocabulario y la estructura de la frase.', en: 'You are on the right track! Let’s review the vocabulary and sentence structure.' });
            showQuestHint();
        } else {
            npcSay({ es: '¡Casi! Comprueba las palabras clave y la estructura que te pide el reto. Pulsa «Pedir una pista» si quieres ayuda.', en: 'Almost! Check the key words and sentence structure requested by the challenge. Press “Pedir una pista” if you want help.' });
        }
    } else {
        npcSay(quest.success, 'success');
        if (activeJournalEntry) {
            activeJournalEntry.completed = true;
            activeJournalEntry.outcome = 'Misión completada';
            activeJournalEntry.updatedAt = Date.now();
            saveJournal();
        }
        answerAttempts.delete(activeNpc.index);
        if (!done.has(activeNpc.index)) {
            const index = activeNpc.index;
            registerPersonalQuestCompletion(quest.id);
            completeQuest(index);
            net.completeQuest(index, quest.id);
        }
    }
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    speechRecognition = new SpeechRecognition();
    speechRecognition.lang = 'es-ES';
    speechRecognition.interimResults = true;
    speechRecognition.continuous = true;
    speechRecognition.maxAlternatives = 8;
    speechRecognition.onstart = () => {
        speechListening = true;
        speechInputUnavailable = false;
        voiceErrorActive = false;
        if (activeNpc?.quest.responseMode === 'speak') updateResponseMode(activeNpc.quest);
        setVoiceStatus('Escuchando… habla ahora en español. Pulsa el micrófono para terminar.', true);
    };
    speechRecognition.onresult = event => {
        for (let index = event.resultIndex; index < event.results.length; index++) {
            const result = event.results[index];
            const alternatives = [];
            for (let candidateIndex = 0; candidateIndex < result.length; candidateIndex++) {
                const candidate = String(result[candidateIndex].transcript || '').trim();
                if (candidate && !alternatives.includes(candidate)) alternatives.push(candidate);
            }
            if (!alternatives.length) continue;
            if (result.isFinal) {
                speechFinalSegments[index] = alternatives[0];
                speechCandidateSegments[index] = alternatives;
                speechInterimSegments[index] = '';
            } else {
                speechInterimSegments[index] = alternatives[0];
            }
        }

        const segmentCount = Math.max(speechFinalSegments.length, speechInterimSegments.length);
        const visibleSegments = Array.from({ length: segmentCount }, (_, index) =>
            speechFinalSegments[index] || speechInterimSegments[index] || '');
        speechTranscript = joinSpeechSegments(speechFinalSegments);
        const recognizedText = joinSpeechSegments(visibleSegments);
        if (!recognizedText) return;

        const candidates = [joinSpeechSegments([speechBaseText, recognizedText])];
        for (let index = 0; index < speechCandidateSegments.length; index++) {
            const alternatives = speechCandidateSegments[index] || [];
            for (const alternative of alternatives.slice(1)) {
                const variant = [...visibleSegments];
                variant[index] = alternative;
                candidates.push(joinSpeechSegments([speechBaseText, ...variant]));
            }
        }
        speechAlternatives = [...new Set(candidates
            .map(candidate => correctQuestSpeechRecognition(candidate, activeNpc?.quest).trim())
            .filter(Boolean))];
        const selectedHypothesis = speechAlternatives.reduce((best, candidate) =>
            scoreSpeechHypothesis(candidate, activeNpc?.quest) > scoreSpeechHypothesis(best, activeNpc?.quest) ? candidate : best,
            speechAlternatives[0] || '');
        responseSource = 'speech';
        speechResponseCaptured = true;
        $('answer').value = selectedHypothesis.slice(0, 200);
        setVoiceStatus(`Transcripción: «${$('answer').value}». Puedes corregirla y pulsar Enviar.`);
        window.clearTimeout(speechSilenceTimer);
        speechSilenceTimer = window.setTimeout(() => {
            if (speechListening) speechRecognition.stop();
        }, 6000);
    };
    speechRecognition.onerror = event => {
        window.clearTimeout(speechSilenceTimer);
        const messages = {
            'not-allowed': 'Permite el acceso al micrófono para usar el dictado.',
            'service-not-allowed': 'El dictado por voz no está permitido en este navegador.',
            'audio-capture': 'No se encontró un micrófono disponible.',
            'no-speech': 'No se detectó voz. Pulsa el micrófono e inténtalo de nuevo.',
            network: 'Falló la conexión del dictado. Puedes volver a intentarlo.'
        };
        if (event.error === 'aborted') return;
        voiceErrorActive = true;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            speechInputUnavailable = true;
            if (activeNpc?.quest.responseMode === 'speak') updateResponseMode(activeNpc.quest);
        }
        setVoiceStatus(messages[event.error] || 'No se pudo iniciar el dictado por voz.');
        clearTimeout(voiceStatusTimer);
        voiceStatusTimer = setTimeout(() => {
            voiceErrorActive = false;
            if (!$('dialog').hidden) setVoiceStatus('');
        }, 4500);
    };
    speechRecognition.onend = () => {
        speechListening = false;
        window.clearTimeout(speechSilenceTimer);
        $('micBtn').classList.remove('listening');
        $('micBtn').setAttribute('aria-pressed', 'false');
        if (!voiceErrorActive) {
            const transcript = $('answer').value.trim();
            setVoiceStatus(speechResponseCaptured && transcript
                ? `Transcripción guardada: «${transcript}». Revísala y pulsa Enviar.`
                : '');
        }
        if (submitAfterSpeechStop) {
            submitAfterSpeechStop = false;
            window.setTimeout(submitAnswer, 0);
        }
    };
} else {
    speechInputUnavailable = true;
    $('micBtn').disabled = true;
    $('micBtn').title = 'El dictado por voz no está disponible en este navegador.';
    $('micBtn').setAttribute('aria-label', 'Dictado por voz no disponible');
}

$('micBtn').onclick = () => {
    if (!speechRecognition) return;
    if (speechListening) {
        window.clearTimeout(speechSilenceTimer);
        speechRecognition.stop();
        setVoiceStatus('Terminando dictado…');
        return;
    }
    clearTimeout(voiceStatusTimer);
    window.clearTimeout(speechSilenceTimer);
    speechBaseText = $('answer').value.trim();
    speechTranscript = '';
    speechAlternatives = [];
    speechFinalSegments = [];
    speechInterimSegments = [];
    speechCandidateSegments = [];
    speechResponseCaptured = false;
    voiceErrorActive = false;
    try {
        speechRecognition.start();
        speechListening = true;
        setVoiceStatus('Escuchando… habla ahora en español. Pulsa el micrófono para terminar.', true);
    } catch (error) {
        speechListening = false;
        setVoiceStatus('No se pudo iniciar el dictado. Inténtalo de nuevo.');
    }
};

$('dialogForm').addEventListener('submit', event => {
    event.preventDefault();
    submitAnswer();
});
$('closeDlg').onclick = closeDialog;
$('hintBtn').onclick = showQuestHint;
$('questActivity').addEventListener('click', event => {
    const button = event.target.closest('[data-task-value]');
    if (button) chooseQuestActivity(button.dataset.taskValue);
});
$('answer').addEventListener('input', () => {
    if (activeNpc?.quest.responseMode === 'speak' && speechResponseCaptured) {
        speechAlternatives = [];
        return;
    }
    responseSource = 'typed';
    speechAlternatives = [];
});
$('answer').addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Enter') {
        event.preventDefault();
        submitAnswer();
    }
    if (event.key === 'Escape') closeDialog();
});

// ---------- Creator editor ----------
$('editBtn').onclick = () => {
    player.pause();
    $('editor').hidden = false;
    $('json').value = JSON.stringify(content, null, 2);
};
$('json').addEventListener('keydown', e => e.stopPropagation());
$('saveEdit').onclick = () => {
    try {
        const updated = JSON.parse($('json').value);
        if (!Array.isArray(updated.quests) || updated.quests.some(q => !q.npc || !Array.isArray(q.pos) || !q.objective?.es || !q.greeting?.es || !Array.isArray(q.accept))) {
            throw new Error('Cada misión necesita npc, pos, objective.es, greeting.es y accept.');
        }
        content = updated;
        saveContent(content);
        done.clear();
        spawnNpcs();
        renderQuests();
        $('editor').hidden = true;
        toast('Contenido guardado ✔');
    } catch (error) {
        alert('JSON error: ' + error.message);
    }
};
$('resetEdit').onclick = () => { $('json').value = JSON.stringify(DEFAULT_CONTENT, null, 2); };
$('closeEdit').onclick = () => { $('editor').hidden = true; player.start(); };
$('previewEpilogueBtn').onclick = previewEpilogue;
function toggleWelcomeEnglish() {
    const showEnglish = $('welcomeTranslation').getAttribute('aria-pressed') !== 'true';
    $('welcomeTranslation').setAttribute('aria-pressed', String(showEnglish));
    $('welcomeTranslation').textContent = showEnglish ? 'Ocultar inglés' : 'Ver ayuda en inglés';
    document.querySelectorAll('.welcome-en').forEach(line => { line.hidden = !showEnglish; });
}

$('welcomeStart').onclick = closeWelcome;
$('prologueFinish').onclick = closeWelcome;
$('introReplayBtn').onclick = () => {
    $('welcome').hidden = false;
    startFullPrologue();
};
$('welcomeTranslation').onclick = toggleWelcomeEnglish;
$('prologueTranslation').onclick = toggleWelcomeEnglish;
$('epilogueTranslation').onclick = toggleEpilogueEnglish;
$('epilogueFinish').onclick = closeEpilogue;
$('epilogueReplayBtn').onclick = showEpilogue;
$('transBtn').onclick = () => {
    showTranslation = !showTranslation;
    $('transBtn').textContent = showTranslation ? 'Traducción: ON' : 'Traducción: OFF';
    document.querySelectorAll('.line').forEach(el => el.classList.toggle('show', showTranslation));
};
$('bookBtn').onclick = () => $('wordbook').hidden ? openWordbook() : closeWordbook();
$('diaryBtn').onclick = () => $('diary').hidden ? openDiary() : closeDiary();
const mobileHud = window.matchMedia('(max-width: 680px)');
function setMobileChatCollapsed(collapsed) {
    const chat = $('chat');
    const cards = $('playerCards');
    chat.classList.toggle('collapsed', collapsed);
    for (const id of ['playerCards', 'chatHint', 'chatLog']) $(id).hidden = collapsed;
    document.querySelector('.chat-compose').hidden = collapsed;
    $('playerPanelToggle').setAttribute('aria-expanded', String(!collapsed));
}
if (mobileHud.matches) setMobileChatCollapsed(true);
mobileHud.addEventListener('change', event => setMobileChatCollapsed(event.matches));
$('playerPanelToggle').onclick = () => {
    const cards = $('playerCards');
    if (mobileHud.matches) {
        setMobileChatCollapsed(!$('chat').classList.contains('collapsed'));
        return;
    }
    cards.hidden = !cards.hidden;
    $('playerPanelToggle').setAttribute('aria-expanded', String(!cards.hidden));
};
$('closeDiary').onclick = closeDiary;
$('diaryEntries').addEventListener('click', event => {
    const entry = event.target.closest('[data-journal-id]');
    if (entry) openJournalEntry(entry.dataset.journalId);
});
$('diaryBack').onclick = () => {
    stopJournalPlayback();
    reviewedJournalEntry = null;
    $('diaryReview').hidden = true;
    $('diaryListView').hidden = false;
};
$('diaryReplay').onclick = replayJournalPhrases;
$('closeWordbook').onclick = closeWordbook;
$('closeWordDiscovery').onclick = closeWordDiscovery;
$('closeDiscovery').onclick = closeWordDiscovery;
$('translationToggle').onclick = () => {
    wordbookTranslationsVisible = !wordbookTranslationsVisible;
    $('translationToggle').textContent = wordbookTranslationsVisible ? 'Ocultar inglés' : 'Ver inglés';
    $('translationToggle').setAttribute('aria-pressed', String(wordbookTranslationsVisible));
    document.querySelectorAll('.vocab-english').forEach(el => { el.hidden = !wordbookTranslationsVisible; });
};
$('discoveryTranslation').onclick = () => {
    const english = $('discoveryEnglish');
    english.hidden = !english.hidden;
    $('discoveryTranslation').textContent = english.hidden ? 'Ver inglés' : 'Ocultar inglés';
    $('discoveryTranslation').setAttribute('aria-pressed', String(!english.hidden));
};

// ---------- Multiplayer avatars, proximity chat and shared quest state ----------
const remotes = new Map();
const identityPlayers = new Map();
const personalQuestCompletions = new Set();
let localIdentity = null;
let playerCardsSignature = '';
function registerPersonalQuestCompletion(questId) {
    if (typeof questId !== 'string' || !questId || personalQuestCompletions.has(questId)) return;
    personalQuestCompletions.add(questId);
    if (localIdentity) {
        localIdentity.completedCount = personalQuestCompletions.size;
        localIdentity.personalCompletedQuestIds = [...personalQuestCompletions];
        if (identityPlayers.has(localIdentity.id)) identityPlayers.set(localIdentity.id, { ...identityPlayers.get(localIdentity.id), completedCount: personalQuestCompletions.size });
    }
    renderPlayerCards();
}
function safeIdentityColor(value, fallback) {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}
function identityAppearance(settings = {}) {
    const clothing = settings.clothingIds || {};
    return {
        gender: settings.gender === 'female' ? 'female' : 'male',
        hairStyle: ['short', 'long', 'textured'].includes(settings.hairStyle) ? settings.hairStyle : 'short',
        hairColor: safeIdentityColor(settings.hairColor, '#3b261e'),
        skinTone: safeIdentityColor(settings.skinTone, '#c78355'),
        outfitColor: safeIdentityColor(settings.outfitColor, '#c0603a'),
        top: (clothing.top || settings.clothingTop) === 'jacket' ? 'jacket' : 'shirt',
        bottom: (clothing.bottom || settings.clothingBottom) === 'skirt' ? 'skirt' : 'pants'
    };
}
function renderPlayerCards() {
    const container = $('playerCards');
    const players = [...identityPlayers.values()];
    if (localIdentity && !identityPlayers.has(localIdentity.id)) players.unshift(localIdentity);
    players.sort((a, b) => Number(Boolean(b.isLocal || b.id === localIdentity?.id)) - Number(Boolean(a.isLocal || a.id === localIdentity?.id)) || String(a.name).localeCompare(String(b.name)));
    const signature = JSON.stringify(players.map(entry => [entry.id, entry.name, identityAppearance(entry.avatar), entry.id === localIdentity?.id, entry.completedCount || 0]));
    if (signature === playerCardsSignature) return;
    playerCardsSignature = signature;
    container.replaceChildren();
    if (!players.length) {
        const empty = document.createElement('div');
        empty.className = 'player-empty';
        empty.textContent = 'Esperando a más personas…';
        container.appendChild(empty);
        return;
    }
    for (const entry of players) {
        const appearance = identityAppearance(entry.avatar);
        const isLocal = entry.id === localIdentity?.id || entry.isLocal;
        const card = document.createElement('article');
        card.className = `player-card${isLocal ? ' local' : ''}`;
        const figure = document.createElement('span');
        figure.className = 'identity-figure';
        figure.dataset.gender = appearance.gender;
        figure.dataset.hair = appearance.hairStyle;
        figure.style.setProperty('--skin-tone', appearance.skinTone);
        figure.style.setProperty('--hair-color', appearance.hairColor);
        figure.style.setProperty('--outfit-color', appearance.outfitColor);
        figure.style.setProperty('--bottom-color', appearance.bottom === 'skirt' ? appearance.outfitColor : '#514a50');
        figure.setAttribute('aria-hidden', 'true');
        for (const part of ['hair', 'head', 'body', 'legs']) {
            const shape = document.createElement('span');
            shape.className = `identity-${part}`;
            figure.appendChild(shape);
        }
        const details = document.createElement('span');
        details.className = 'identity-copy';
        const name = document.createElement('strong');
        name.textContent = String(entry.name || 'Jugador').slice(0, 40);
        const description = document.createElement('small');
        const gender = appearance.gender === 'female' ? 'Exploradora' : 'Explorador';
        const hair = appearance.hairStyle === 'textured' ? 'rizado' : appearance.hairStyle === 'long' ? 'largo' : 'corto';
        const top = appearance.top === 'jacket' ? 'chaqueta' : 'camisa';
        const bottom = appearance.bottom === 'skirt' ? 'falda' : 'pantalón';
        description.textContent = `${isLocal ? 'Tú · ' : ''}${gender} · Pelo ${hair} · ${top} · ${bottom}`;
        const progress = document.createElement('small');
        progress.className = 'identity-progress';
        const completedCount = Number.isInteger(entry.completedCount) ? Math.max(0, entry.completedCount) : 0;
        progress.textContent = `${completedCount} ${completedCount === 1 ? 'misión completada' : 'misiones completadas'}`;
        details.append(name, description, progress);
        card.append(figure, details);
        container.appendChild(card);
    }
}
function playerPosArray() {
    if (!player) return [0, 0.1, 4];
    const p = player.position;
    return [p.x, p.y, p.z];
}
function chatLine(message, mine = false) {
    const row = document.createElement('div');
    row.className = `chat-message${mine ? ' mine' : ''}`;
    const name = document.createElement('b');
    name.textContent = `${mine ? 'Tú' : message.name}: `;
    const text = document.createElement('span');
    text.textContent = message.text;
    row.append(name, text);
    $('chatLog').appendChild(row);
    while ($('chatLog').children.length > 25) $('chatLog').firstElementChild.remove();
    $('chatLog').scrollTop = $('chatLog').scrollHeight;
}

const pendingWordDiscoveries = [];
const pendingQuestProgress = [];
function applyWordDiscovery(event) {
    const item = WORD_DISCOVERIES.find(entry => entry.id === event.wordId);
    if (!item || !player || !Array.isArray(event.pos) || event.pos.length < 3 || event.pos.some(value => !Number.isFinite(value))) return;
    const here = playerPosArray();
    if (Math.hypot(event.pos[0] - here[0], event.pos[2] - here[2]) > CHAT_RADIUS) return;

    const finder = String(event.playerName || 'Un vecino').slice(0, 40);
    if (!wordFoundBy.has(item.id)) {
        wordFoundBy.set(item.id, finder);
        saveWordFinders();
    }
    const isNew = !discoveredWords.has(item.id);
    if (isNew) {
        discoveredWords.add(item.id);
        saveDiscoveredWords();
        toast(`¡${finder} encontró «${item.word}»! Su hallazgo suma al libro del equipo.`);
    }
    updateDiscoveryVisibility();
    renderVocabulary();
}

const net = connect(peers => {
    const peerList = Object.values(peers).filter(Boolean);
    peerList.forEach(peer => mergeSharedQuestProgress(peer, peer.name || '', false));
    const seenIdentities = new Set();
    peerList.forEach(peer => {
        if (!peer.id) return;
        seenIdentities.add(peer.id);
        const validQuestIds = new Set(content.quests.map(quest => quest.id).filter(Boolean));
        const completedCount = Array.isArray(peer.personalCompletedQuestIds)
            ? new Set(peer.personalCompletedQuestIds.filter(id => typeof id === 'string' && validQuestIds.has(id))).size
            : 0;
        identityPlayers.set(peer.id, { id: peer.id, name: peer.name || 'Jugador', avatar: peer.avatar || {}, completedCount });
    });
    for (const id of identityPlayers.keys()) {
        if (!seenIdentities.has(id) && id !== localIdentity?.id) identityPlayers.delete(id);
    }
    renderPlayerCards();
    if (!player) return;
    const seen = new Set();
    peerList.forEach(peer => {
        if (!peer || !peer.id) return;
        const pos = Array.isArray(peer.pos) ? peer.pos : [peer.x ?? peer.position?.[0], peer.y ?? peer.position?.[1], peer.z ?? peer.position?.[2]];
        if (pos.some(value => !Number.isFinite(value))) return;
        seen.add(peer.id);
        let remote = remotes.get(peer.id);
        if (!remote) {
            const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 1.1), new THREE.MeshStandardMaterial({ color: '#f0b030' }));
            const label = makeLabel(peer.name || 'Jugador', '#8a5cc0');
            label.position.y = 1.4;
            mesh.add(label);
            scene.add(mesh);
            remote = { mesh, target: new THREE.Vector3(), name: peer.name || 'Jugador' };
            remotes.set(peer.id, remote);
        }
        remote.target.set(pos[0], pos[1] + 0.9, pos[2]);
    });
    for (const [id, remote] of remotes) {
        if (!seen.has(id)) {
            scene.remove(remote.mesh);
            remote.mesh.geometry.dispose();
            remote.mesh.material.dispose();
            remote.mesh.children.forEach(child => clearSprite(child));
            remotes.delete(id);
        }
    }
}, (message, local = false) => {
    if (local) {
        chatLine(message, true);
        return;
    }
    const pos = message.pos;
    if (!Array.isArray(pos) || pos.length < 3 || pos.some(value => !Number.isFinite(value))) return;
    const here = playerPosArray();
    const distance = Math.hypot(pos[0] - here[0], pos[2] - here[2]);
    if (distance <= CHAT_RADIUS) chatLine(message);
}, event => {
    if (event.type === 'wordFound') {
        if (!player) {
            pendingWordDiscoveries.push(event);
            return;
        }
        applyWordDiscovery(event);
        return;
    }
    if (event.type === 'questComplete' || event.type === 'progressSnapshot') {
        if (!player) {
            pendingQuestProgress.push(event);
            return;
        }
        mergeSharedQuestProgress(event, event.playerName, event.type === 'questComplete');
    }
});

function sendChat() {
    const input = $('chatIn');
    const text = input.value.trim().slice(0, 140);
    if (!text) return;
    if (!isSpanishText(text)) {
        toast('Este chat es para practicar español. ¡Inténtalo otra vez!');
        return;
    }
    net.chat(text, playerPosArray());
    input.value = '';
    input.blur();
    player.start();
}
$('chatSend').onclick = sendChat;
$('chatIn').addEventListener('keydown', e => {
    e.stopPropagation();
    if (e.key === 'Enter') sendChat();
    if (e.key === 'Escape') {
        e.target.blur();
        player.start();
    }
});

// ---------- Input ----------
let nearNpc = null;
const worldClickStarts = new Map();
renderer.domElement.addEventListener('pointerdown', event => {
    if (!player?.active || !event.isPrimary || event.button !== 0) return;
    worldClickStarts.set(event.pointerId, { x: event.clientX, y: event.clientY });
});
document.addEventListener('pointerup', event => {
    const start = worldClickStarts.get(event.pointerId);
    worldClickStarts.delete(event.pointerId);
    if (!start || !player?.active || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) return;
    handleWorldSelection({ event });
});
document.addEventListener('pointercancel', event => worldClickStarts.delete(event.pointerId));
window.addEventListener('keydown', e => {
    if (e.code === 'Escape' && !$('welcome').hidden && $('fullPrologue').hidden) {
        e.preventDefault();
        closeWelcome();
        return;
    }
    if (e.code === 'Escape' && !$('epilogue').hidden) {
        e.preventDefault();
        if (!$('epilogueFinish').hidden) closeEpilogue();
        return;
    }
    if (e.code === 'Escape' && !$('dialog').hidden) {
        e.preventDefault();
        closeDialog();
        return;
    }
    if (e.code === 'Escape' && !$('wordDiscovery').hidden) {
        e.preventDefault();
        closeWordDiscovery();
        return;
    }
    if (e.code === 'Escape' && !$('wordbook').hidden) {
        e.preventDefault();
        closeWordbook();
        return;
    }
    if (e.code === 'Escape' && !$('diary').hidden) {
        e.preventDefault();
        closeDiary();
        return;
    }
    if (!player?.active) return;
    if (e.code === 'KeyE') {
        if (nearNpc) openDialog(nearNpc);
        else if (nearDiscovery) openWordDiscovery(nearDiscovery);
    }
    if (e.code === 'KeyV') openWordbook();
    if (e.code === 'KeyM') {
        muted = !muted;
        music.muted = muted;
        if (muted) window.speechSynthesis?.cancel();
    }
    if (e.code === 'KeyT' || e.code === 'Enter') {
        e.preventDefault();
        player.pause();
        $('chatIn').focus();
    }
});

$('readyBtn').onclick = startGame;
$('resumeBtn').onclick = () => player?.start();
renderQuests();
renderVocabulary();
renderJournal();
$('journalCount').textContent = String(journalEntries.length);

// ---------- Game loop ----------
const timer = new THREE.Timer();
let publishTimer = 0;
renderer.setAnimationLoop(time => {
    timer.update(time);
    const dt = Math.max(0, timer.getDelta());
    if (world && player) {
        world.advance(dt, {
            paused: !player.active,
            afterStep: step => {
                const p = player.position;
                let approachedNpc = null;
                let nearestDistanceSq = NPC_INTERACTION_RADIUS * NPC_INTERACTION_RADIUS;
                for (const npc of npcs) {
                    if (!npc.handle.root.visible) continue;
                    const npcPosition = npc.handle.position;
                    const dx = npcPosition.x - p.x;
                    const dz = npcPosition.z - p.z;
                    const distanceSq = dx * dx + dz * dz;
                    if (distanceSq < nearestDistanceSq) {
                        nearestDistanceSq = distanceSq;
                        approachedNpc = npc;
                    }
                }
                let approachedDiscovery = null;
                let nearestWordDistanceSq = Infinity;
                for (const item of WORD_DISCOVERIES) {
                    if (!isDiscoveryUnlocked(item)) continue;
                    const dx = item.pos[0] - p.x;
                    const dz = item.pos[2] - p.z;
                    const distanceSq = dx * dx + dz * dz;
                    const radius = item.radius || WORD_INTERACTION_RADIUS;
                    if (distanceSq <= radius * radius && distanceSq < nearestWordDistanceSq) {
                        nearestWordDistanceSq = distanceSq;
                        approachedDiscovery = item;
                    }
                }
                nearDiscovery = approachedDiscovery;
                if (approachedNpc !== nearNpc) {
                    if (nearNpc) {
                        nearNpc.returningHome = true;
                        nearNpc.handle.stopAnimation?.();
                    }
                    nearNpc = approachedNpc;
                    if (nearNpc) {
                        nearNpc.returningHome = false;
                        nearNpc.handle.playAnimation('Interact', { fade: 0.18 });
                    }
                }
                for (const npc of npcs) {
                    if (!npc.handle.root.visible) {
                        npc.handle.setVelocity([0, 0, 0]);
                        continue;
                    }
                    const position = npc.handle.position;
                    const homeX = npc.quest.pos[0];
                    const homeZ = npc.quest.pos[2];
                    let targetX;
                    let targetZ;

                    if (npc === nearNpc) {
                        npc.wanderTarget = null;
                        npc.wanderWait = 0;
                        npc.handle.setVelocity([0, 0, 0]);
                        turnNpcToward(npc, p.x - position.x, p.z - position.z);
                        continue;
                    }

                    if (npc.storyThreat) {
                        const dx = npc.storyTarget.x - position.x;
                        const dz = npc.storyTarget.z - position.z;
                        const distance = Math.hypot(dx, dz);
                        if (distance < 0.3) {
                            npc.handle.setVelocity([0, 0, 0]);
                            continue;
                        }
                        turnNpcToward(npc, dx, dz);
                        const approachSpeed = 1.35 + (eraserStorm?.userData.pressure || 0) * 0.3;
                        npc.handle.setVelocity([dx / distance * approachSpeed, 0, dz / distance * approachSpeed]);
                        continue;
                    }

                    if (npc.returningHome) {
                        targetX = homeX;
                        targetZ = homeZ;
                    } else {
                        npc.wanderWait = Math.max(0, npc.wanderWait - step);
                        if (npc.wanderWait > 0) {
                            npc.handle.setVelocity([0, 0, 0]);
                            continue;
                        }
                        if (!npc.wanderTarget) {
                            const angle = Math.random() * Math.PI * 2;
                            const radius = 0.55 + Math.random() * NPC_WANDER_RADIUS;
                            npc.wanderTarget = {
                                x: homeX + Math.cos(angle) * radius,
                                z: homeZ + Math.sin(angle) * radius
                            };
                        }
                        targetX = npc.wanderTarget.x;
                        targetZ = npc.wanderTarget.z;
                    }

                    const dx = targetX - position.x;
                    const dz = targetZ - position.z;
                    const distance = Math.hypot(dx, dz);
                    if (distance < 0.22) {
                        npc.handle.setVelocity([0, 0, 0]);
                        npc.wanderTarget = null;
                        if (npc.returningHome) npc.returningHome = false;
                        else npc.wanderWait = 0.7 + Math.random() * 2.2;
                        continue;
                    }
                    const speed = npc.returningHome ? 1.1 : npc.wanderSpeed;
                    npc.handle.setVelocity([dx / distance * speed, 0, dz / distance * speed]);
                }
                publishTimer += step;
                if (publishTimer > 0.15) {
                    publishTimer = 0;
                    net.publish({
                        pos: [p.x, p.y, p.z],
                        avatar: selectedAvatar,
                        personalCompletedQuestIds: [...personalQuestCompletions],
                        completedQuests: [...done],
                        completedQuestIds: [...done].map(index => content.quests[index]?.id).filter(Boolean)
                    });
                }
            }
        });
        $('prompt').hidden = !(player.active && (nearNpc || nearDiscovery));
        if (nearNpc) {
            const nextIndex = content.quests.findIndex((quest, index) => !quest.optional && !done.has(index));
            const available = done.has(nearNpc.index)
                || (nearNpc.quest.optional ? isQuestUnlocked(nearNpc.quest) : nearNpc.index === nextIndex);
            if (available) $('prompt').textContent = `Toca o haz clic en el nombre de ${nearNpc.quest.npc} para hablar${nearNpc.quest.optional ? ' · misión secundaria' : ''}`;
            else if (nearNpc.quest.optional) {
                const prerequisite = content.quests.find(item => item.id === nearNpc.quest.unlockAfter);
                $('prompt').textContent = `🔒 Misión secundaria · tras ${prerequisite?.npc || 'el reto previo'}`;
            } else {
                $('prompt').textContent = `🔒 ${nearNpc.quest.npc} · completa primero ${content.quests[previousMainQuestIndex(nearNpc.index)]?.npc || 'el reto anterior'}`;
            }
        }
        else if (nearDiscovery && discoveredWords.has(nearDiscovery.id)) $('prompt').textContent = `[Clic / E] Repasar: ${nearDiscovery.word}`;
        else if (nearDiscovery) $('prompt').textContent = `[Clic / E] Descubrir palabra ${nearDiscovery.icon}`;
        const menuOpen = !$('customizer').hidden || !$('welcome').hidden || !$('dialog').hidden || !$('wordDiscovery').hidden || !$('wordbook').hidden || !$('diary').hidden || !$('editor').hidden || document.activeElement === $('chatIn');
        $('pause').hidden = player.active || menuOpen;
        let nearbyPlayers = 0;
        const p = player.position;
        remotes.forEach(remote => {
            remote.mesh.position.lerp(remote.target, 0.2);
            if (Math.hypot(remote.target.x - p.x, remote.target.z - p.z) <= CHAT_RADIUS) nearbyPlayers++;
        });
        $('nearbyCount').textContent = `${nearbyPlayers} cerca`;
        npcs.forEach((npc, index) => {
            const bob = Math.sin(time / 400 + index) * 0.06;
            const position = npc.handle.position;
            npc.marker.position.set(position.x, position.y + npc.markerY + bob, position.z);
        });
        updateNpcNameButtons(time);
        discoveryMarkers.forEach(({ item, marker }, index) => {
            marker.position.y = item.markerHeight + Math.sin(time / 500 + index) * 0.08;
            marker.visible = shouldShowDiscoveryMarker(item);
        });
        if (eraserStorm) {
            eraserStorm.position.y = 11.5 + Math.sin(time / 1450) * 0.42;
            eraserStorm.rotation.y = Math.sin(time / 3200) * 0.025;
        }
    } else {
        previewAvatar.rotation.y = Math.sin(time * 0.00035) * 0.22;
    }
    renderer.render(scene, camera);
});
