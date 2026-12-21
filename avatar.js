import * as THREE from 'three';
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js';

export const DEFAULT_PLAYER_SETTINGS = Object.freeze({
  gender: 'male',
  hairStyle: 'short',
  hairMeshIndex: 0,
  hairColor: '#3b261e',
  clothingIds: Object.freeze({ top: 'shirt', bottom: 'pants' }),
  outfitStyle: 'shirt',
  outfitColor: '#c0603a',
  skinTone: '#c78355',
  heightScale: 1,
  weightScale: 1
});

// NPC presets are keyed by stable quest IDs and never read playerSettings.
export const NPC_AVATAR_PRESETS = Object.freeze({
  npc_panadera: Object.freeze({
    modelPath: 'assets/models/female-baker.glb',
    gender: 'female',
    headTexture: 'female',
    hairStyle: 'long',
    hairMeshIndex: 1,
    hairVariant: 'tied-back',
    hairColor: '#3b261e',
    clothingIds: Object.freeze({ top: 'shirt', bottom: 'pants' }),
    outfitStyle: 'shirt',
    outfitColor: '#f1e5ce',
    uniform: 'baker-white-cream'
  }),
  npc_pablo: Object.freeze({
    modelPath: 'assets/models/child_pablo.glb',
    gender: 'male',
    headTexture: 'male',
    hairStyle: 'short',
    hairMeshIndex: 0,
    hairColor: '#3b261e',
    clothingIds: Object.freeze({ top: 'shirt', bottom: 'pants' }),
    outfitStyle: 'shirt',
    outfitColor: '#4f8fe0',
    voiceAge: 'child',
    npcHeight: 1.45
  }),
  side_child_sofia: Object.freeze({ modelPath: 'assets/models/child-sofia-cartographer.glb', gender: 'female', hairStyle: 'textured', hairColor: '#29242a', outfitColor: '#60834a', voiceAge: 'child', npcHeight: 1.42 }),
  side_child_milo: Object.freeze({ modelPath: 'assets/models/child-milo-bell-scout.glb', gender: 'male', hairStyle: 'textured', hairColor: '#6a3f27', outfitColor: '#e0b64f', voiceAge: 'child', npcHeight: 1.4 }),
  npc_marta: Object.freeze({
    modelPath: 'assets/models/plaza-guard-marta.glb',
    gender: 'female',
    hairStyle: 'short',
    hairMeshIndex: 0,
    hairColor: '#29242a',
    clothingIds: Object.freeze({ top: 'jacket', bottom: 'pants' }),
    outfitStyle: 'jacket',
    outfitColor: '#60834a',
    uniform: 'plaza-guard'
  }),
  npc_ines: Object.freeze({ modelPath: 'assets/models/town-librarian-ines.glb', gender: 'female', voiceAge: 'elder', hairStyle: 'long', hairColor: '#ded1b8', outfitColor: '#805b9c', npcHeight: 1.68 }),
  npc_tomas: Object.freeze({ modelPath: 'assets/models/town-orchard-tomas.glb', gender: 'male', hairStyle: 'short', hairColor: '#3b261e', outfitColor: '#56844d', npcHeight: 1.82 }),
  npc_elena: Object.freeze({ modelPath: 'assets/models/town-fisher-elena.glb', gender: 'female', hairStyle: 'long', hairColor: '#29242a', outfitColor: '#438c9a', npcHeight: 1.76 }),
  npc_mateo: Object.freeze({ modelPath: 'assets/models/town-innkeeper-mateo.glb', gender: 'male', hairStyle: 'short', hairColor: '#6a3f27', outfitColor: '#a66049', npcHeight: 1.8 }),
  npc_pilar: Object.freeze({ modelPath: 'assets/models/town-trail-guide-pilar.glb', gender: 'female', hairStyle: 'short', hairColor: '#ded1b8', outfitColor: '#587f78', npcHeight: 1.6 }),
  npc_valle_guia: Object.freeze({ modelPath: 'assets/models/valley-wayfinder-luz-rigged.glb', gender: 'female', hairStyle: 'short', hairColor: '#29242a', outfitColor: '#3b7890', npcHeight: 1.72 }),
  npc_valle_mercado: Object.freeze({ modelPath: 'assets/models/valley-market-vendor-omar-rigged.glb', gender: 'male', hairStyle: 'short', hairColor: '#3b261e', outfitColor: '#754e86', npcHeight: 1.78 }),
  npc_valle_maestra: Object.freeze({ modelPath: 'assets/models/valley-language-teacher-ines-rigged.glb', gender: 'female', hairStyle: 'long', hairColor: '#ded1b8', outfitColor: '#754e86', npcHeight: 1.62 }),
  side_botanica_sendero: Object.freeze({ modelPath: 'assets/models/trail-botanist-mar.glb', gender: 'female', hairStyle: 'long', hairColor: '#a94d35', outfitColor: '#60834a', npcHeight: 1.68 }),
  side_campana_valle: Object.freeze({ modelPath: 'assets/models/valley-bellkeeper-nico.glb', gender: 'male', hairStyle: 'short', hairColor: '#d8a64f', outfitColor: '#3b7890', npcHeight: 1.75 }),
  side_lunch_biblioteca: Object.freeze({ modelPath: 'assets/models/assistant-alma.glb', gender: 'female', hairStyle: 'long', hairColor: '#29242a', outfitColor: '#b56c45', npcHeight: 1.58 }),
  intro_apothecary_ink: Object.freeze({ modelPath: 'assets/models/apothecary-rosa.glb', gender: 'female', hairStyle: 'long', hairColor: '#a94d35', outfitColor: '#628875', npcHeight: 1.72 }),
  intro_smith_medallion: Object.freeze({ modelPath: 'assets/models/blacksmith-bruno.glb', gender: 'male', hairStyle: 'short', hairColor: '#3b261e', outfitColor: '#9b7053', npcHeight: 1.82 }),
  campaign_valle_map: Object.freeze({ modelPath: 'assets/models/cartographer-luis.glb', gender: 'male', hairStyle: 'short', hairColor: '#6a3f27', outfitColor: '#668b78', npcHeight: 1.78 }),
  campaign_lantern: Object.freeze({ modelPath: 'assets/models/lanternkeeper-celia.glb', gender: 'female', hairStyle: 'long', hairColor: '#29242a', outfitColor: '#bc8651', npcHeight: 1.68 }),
  campaign_clapper: Object.freeze({ modelPath: 'assets/models/bell-apprentice-teo.glb', gender: 'male', hairStyle: 'short', hairColor: '#6a3f27', outfitColor: '#9c7948', voiceAge: 'child', npcHeight: 1.48 }),
  campaign_herbs: Object.freeze({ modelPath: 'assets/models/curandera-eva.glb', gender: 'female', hairStyle: 'long', hairColor: '#3b261e', outfitColor: '#73945d', npcHeight: 1.68 }),
  campaign_pennant: Object.freeze({ modelPath: 'assets/models/messenger-dani.glb', gender: 'male', hairStyle: 'short', hairColor: '#29242a', outfitColor: '#bf6f4c', npcHeight: 1.7 }),
  campaign_bridge_hinge: Object.freeze({ modelPath: 'assets/models/guardian-vera.glb', gender: 'female', hairStyle: 'short', hairColor: '#6a3f27', outfitColor: '#688b84', npcHeight: 1.76 }),
  campaign_route_ribbon: Object.freeze({ modelPath: 'assets/models/trail-scout-kai.glb', gender: 'male', hairStyle: 'short', hairColor: '#3b261e', outfitColor: '#557d9b', npcHeight: 1.72 }),
  campaign_resin: Object.freeze({ modelPath: 'assets/models/resin-maker-gil.glb', gender: 'male', hairStyle: 'textured', hairColor: '#6a3f27', outfitColor: '#93754f', npcHeight: 1.8 }),
  campaign_bridge_plank: Object.freeze({ modelPath: 'assets/models/carpenter-luz.glb', gender: 'female', hairStyle: 'short', hairColor: '#29242a', outfitColor: '#9b704b', npcHeight: 1.7 }),
  campaign_warning_bell: Object.freeze({ modelPath: 'assets/models/forest-sentinel-sol.glb', gender: 'female', hairStyle: 'long', hairColor: '#3b261e', outfitColor: '#8a764c', npcHeight: 1.72 }),
  campaign_bell_rope: Object.freeze({ modelPath: 'assets/models/bellkeeper-mila.glb', gender: 'female', hairStyle: 'long', hairColor: '#a94d35', outfitColor: '#9e654d', npcHeight: 1.72 }),
  campaign_nameplate: Object.freeze({ modelPath: 'assets/models/signwriter-abel.glb', gender: 'male', hairStyle: 'short', hairColor: '#3b261e', outfitColor: '#ad7849', npcHeight: 1.78 }),
  campaign_ink_filter: Object.freeze({ modelPath: 'assets/models/inkmaker-nora.glb', gender: 'female', hairStyle: 'long', hairColor: '#29242a', outfitColor: '#708899', npcHeight: 1.7 }),
  campaign_family_letter: Object.freeze({ modelPath: 'assets/models/chronicler-omar.glb', gender: 'male', hairStyle: 'short', hairColor: '#6a3f27', outfitColor: '#8c6985', npcHeight: 1.78 }),
  campaign_seal_shard: Object.freeze({ modelPath: 'assets/models/defender-ana.glb', gender: 'female', hairStyle: 'short', hairColor: '#29242a', outfitColor: '#597c72', npcHeight: 1.76 }),
  npc_borradora_final: Object.freeze({ modelPath: 'assets/models/gran-borradora.glb', gender: 'female', hairStyle: 'textured', hairColor: '#29242a', outfitColor: '#665287', npcHeight: 2.4 })
});

const GENDERS = ['male', 'female'];
const HAIR_STYLES = ['short', 'long', 'textured'];
const OUTFIT_TOPS = ['shirt', 'jacket'];
const OUTFIT_BOTTOMS = ['pants', 'skirt'];
const HAIR_COLORS = ['#3b261e', '#6a3f27', '#d8a64f', '#29242a', '#a94d35'];
const OUTFIT_COLORS = ['#c0603a', '#3b7890', '#60834a', '#e0b64f', '#754e86', '#f1e5ce', '#4f8fe0'];
const SKIN_TONES = ['#f0c7a0', '#c78355', '#a96948', '#804a38', '#61392f'];
const HEIGHT_RANGE = [0.88, 1.12];
const WEIGHT_RANGE = [0.86, 1.16];

function validChoice(value, choices, fallback) {
  return choices.includes(value) ? value : fallback;
}

function clampScale(value, [min, max], fallback = 1) {
  const number = Number(value);
  return Number.isFinite(number) ? THREE.MathUtils.clamp(number, min, max) : fallback;
}

function hairStyleFromSettings(settings = {}) {
  if (HAIR_STYLES.includes(settings.hairStyle)) return settings.hairStyle;
  const index = Number(settings.hairMeshIndex);
  if (Number.isInteger(index) && index >= 0 && index < HAIR_STYLES.length) return HAIR_STYLES[index];
  if (settings.hairStyle === 'ponytail') return 'long';
  if (settings.hairStyle === 'curly') return 'textured';
  return DEFAULT_PLAYER_SETTINGS.hairStyle;
}

function normalizeSettings(settings = {}) {
  const legacyOutfit = settings.outfitStyle;
  const legacyTop = legacyOutfit === 'jacket' ? 'jacket' : 'shirt';
  const legacyBottom = legacyOutfit === 'dress' ? 'skirt' : 'pants';
  const clothing = settings.clothingIds || {};
  const top = settings.clothingTop || clothing.top || legacyTop;
  const bottom = settings.clothingBottom || clothing.bottom || legacyBottom;
  const hairStyle = hairStyleFromSettings(settings);
  return {
    gender: validChoice(settings.gender, GENDERS, DEFAULT_PLAYER_SETTINGS.gender),
    hairStyle,
    hairMeshIndex: HAIR_STYLES.indexOf(hairStyle),
    hairColor: validChoice(settings.hairColor, HAIR_COLORS, DEFAULT_PLAYER_SETTINGS.hairColor),
    clothingIds: {
      top: validChoice(top, OUTFIT_TOPS, DEFAULT_PLAYER_SETTINGS.clothingIds.top),
      bottom: validChoice(bottom, OUTFIT_BOTTOMS, DEFAULT_PLAYER_SETTINGS.clothingIds.bottom)
    },
    outfitColor: validChoice(settings.outfitColor, OUTFIT_COLORS, DEFAULT_PLAYER_SETTINGS.outfitColor),
    skinTone: validChoice(settings.skinTone, SKIN_TONES, DEFAULT_PLAYER_SETTINGS.skinTone),
    heightScale: clampScale(settings.heightScale, HEIGHT_RANGE),
    weightScale: clampScale(settings.weightScale, WEIGHT_RANGE)
  };
}

function readStoredSettings() {
  try {
    const raw = localStorage.getItem('plazaPlayerSettings');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export const playerSettings = normalizeSettings(readStoredSettings());
if (typeof window !== 'undefined') window.playerSettings = playerSettings;

export function savePlayerSettings(settings = {}) {
  Object.assign(playerSettings, normalizeSettings(settings));
  playerSettings.outfitStyle = playerSettings.clothingIds.top;
  playerSettings.clothingTop = playerSettings.clothingIds.top;
  playerSettings.clothingBottom = playerSettings.clothingIds.bottom;
  if (typeof window !== 'undefined') window.playerSettings = playerSettings;
  try {
    localStorage.setItem('plazaPlayerSettings', JSON.stringify(playerSettings));
  } catch {
    // The in-memory global remains available when browser storage is disabled.
  }
  return playerSettings;
}

function normalizedName(value) {
  return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ');
}

function familyForName(value) {
  const name = normalizedName(value);
  if (/\b(hair|pelo|cabello|hairstyle)\b/.test(name)) return 'hair';
  if (/\b(jacket|chaqueta|coat|hoodie|shirt|camisa|top|t shirt|tshirt|blouse|blusa|outfit|clothing|ropa)\b/.test(name)) return 'top';
  if (/\b(pants|trousers|trouser|pantalones|pantalon|skirt|falda|lower body|lowerbody)\b/.test(name)) return 'bottom';
  if (/\b(skin|piel|body|face|head|arm|leg|hand|torso|neck)\b/.test(name)) return 'skin';
  return null;
}

function variantForName(family, value) {
  const name = normalizedName(value);
  if (family === 'hair') {
    if (/\b(long|ponytail|braid|braided|bun)\b/.test(name)) return 'long';
    if (/\b(curly|curl|textured|afro|wavy)\b/.test(name)) return 'textured';
    if (/\b(short|cropped|buzz)\b/.test(name)) return 'short';
  }
  if (family === 'top') {
    if (/\b(jacket|chaqueta|coat|hoodie)\b/.test(name)) return 'jacket';
    if (/\b(shirt|camisa|t shirt|tshirt|blouse|blusa)\b/.test(name)) return 'shirt';
  }
  if (family === 'bottom') {
    if (/\b(skirt|falda)\b/.test(name)) return 'skirt';
    if (/\b(pants|trousers|trouser|pantalones|pantalon)\b/.test(name)) return 'pants';
  }
  return null;
}

function cloneMaterials(root) {
  const materialCopies = new Map();
  root.traverse(object => {
    if (!object.isMesh || !object.material) return;
    object.castShadow = true;
    object.receiveShadow = true;
    const copyMaterial = material => {
      if (!materialCopies.has(material)) materialCopies.set(material, material.clone());
      return materialCopies.get(material);
    };
    object.material = Array.isArray(object.material) ? object.material.map(copyMaterial) : copyMaterial(object.material);
  });
}

function collectParts(root) {
  const parts = [];
  root.traverse(object => {
    if (!object.isMesh) return;
    const materials = (Array.isArray(object.material) ? object.material : [object.material]).filter(Boolean);
    const objectFamily = familyForName(object.name);
    const materialFamilies = materials.map(material => ({ material, family: familyForName(material.name) }));
    parts.push({
      mesh: object,
      baseVisible: object.visible,
      // Only toggle clearly named sub-meshes. Material groups on a combined body mesh
      // remain intact, while separately modeled hair/clothing variants can be selected.
      family: objectFamily,
      variant: objectFamily ? variantForName(objectFamily, object.name) : null,
      materials,
      materialFamilies
    });
  });
  const hasFamily = family => parts.some(part => part.family === family || part.materialFamilies.some(entry => entry.family === family));
  return {
    parts,
    capabilities: {
      hairStyle: parts.some(part => part.family === 'hair' && part.variant),
      hairColor: hasFamily('hair'),
      clothingTop: parts.some(part => part.family === 'top' && part.variant),
      clothingBottom: parts.some(part => part.family === 'bottom' && part.variant),
      outfitColor: hasFamily('top') || hasFamily('bottom'),
      skinTone: hasFamily('skin')
    }
  };
}

function applyVariant(parts, family, selected) {
  const candidates = parts.filter(part => part.family === family && part.variant);
  if (!candidates.length) return;
  const matching = candidates.filter(part => part.variant === selected);
  const show = matching.length ? new Set(matching) : new Set([candidates[0]]);
  for (const part of candidates) part.mesh.visible = show.has(part);
}

function tint(material, color) {
  if (material?.color?.isColor) material.color.set(color);
}

function buildFallbackCharacterMesh(settings = DEFAULT_PLAYER_SETTINGS) {
  const normalized = normalizeSettings(settings);
  const group = new THREE.Group();
  const isFemale = normalized.gender === 'female';
  const isChild = settings.voiceAge === 'child';

  const skinMat = new THREE.MeshStandardMaterial({ color: normalized.skinTone, roughness: 0.65 });
  const topMat = new THREE.MeshStandardMaterial({ color: normalized.outfitColor, roughness: 0.75 });
  const bottomMat = new THREE.MeshStandardMaterial({
    color: normalized.clothingIds?.bottom === 'skirt' ? normalized.outfitColor : '#334155',
    roughness: 0.82
  });
  const hairMat = new THREE.MeshStandardMaterial({ color: normalized.hairColor, roughness: 0.85 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#2b211a', roughness: 0.85 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.3 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: '#1e1b18', roughness: 0.2 });
  const lipMat = new THREE.MeshStandardMaterial({ color: '#b5655b', roughness: 0.6 });

  // Torso & neck
  const shoulderW = isFemale ? 0.19 : 0.22;
  const waistW = isFemale ? 0.15 : 0.19;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(shoulderW, waistW, 0.54, 16), topMat);
  torso.position.y = 1.04;
  torso.scale.set(1, 1, 0.72);
  torso.castShadow = true;
  group.add(torso);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.14, 12), skinMat);
  neck.position.y = 1.35;
  group.add(neck);

  // Baker apron or guard belt accent
  if (settings.uniform === 'baker-white-cream') {
    const apron = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.52, 0.04), new THREE.MeshStandardMaterial({ color: '#fffdf7', roughness: 0.8 }));
    apron.position.set(0, 0.88, 0.14);
    group.add(apron);
  } else if (settings.uniform === 'plaza-guard') {
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(waistW + 0.01, waistW + 0.01, 0.07, 16), shoeMat);
    belt.position.y = 0.81;
    belt.scale.set(1, 1, 0.74);
    group.add(belt);
  }

  // Legs & shoes
  if (normalized.clothingIds?.bottom === 'skirt') {
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 16), bottomMat);
    skirt.position.y = 0.62;
    skirt.castShadow = true;
    group.add(skirt);
  }
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.062, 0.68, 12), normalized.clothingIds?.bottom === 'skirt' ? skinMat : bottomMat);
    leg.position.set(side * 0.095, 0.41, 0);
    leg.castShadow = true;
    group.add(leg);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.21), shoeMat);
    shoe.position.set(side * 0.095, 0.04, 0.04);
    shoe.castShadow = true;
    group.add(shoe);

    // Arms & hands
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.48, 10), topMat);
    arm.position.set(side * (shoulderW + 0.05), 1.04, 0);
    arm.rotation.z = side * -0.08;
    arm.castShadow = true;
    group.add(arm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), skinMat);
    hand.position.set(side * (shoulderW + 0.07), 0.78, 0);
    group.add(hand);
  }

  // Head & facial features
  const headRadius = isChild ? 0.21 : 0.195;
  const headY = 1.56;
  const head = new THREE.Mesh(new THREE.SphereGeometry(headRadius, 20, 18), skinMat);
  head.position.y = headY;
  head.scale.set(0.94, 1.06, 0.96);
  head.castShadow = true;
  group.add(head);

  for (const side of [-1, 1]) {
    const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), eyeWhiteMat);
    eyeWhite.position.set(side * 0.068, headY + 0.02, headRadius * 0.86);
    eyeWhite.scale.set(1.1, 0.85, 0.5);
    group.add(eyeWhite);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), pupilMat);
    pupil.position.set(side * 0.068, headY + 0.02, headRadius * 0.92);
    group.add(pupil);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, 0.015), hairMat);
    brow.position.set(side * 0.068, headY + 0.062, headRadius * 0.9);
    brow.rotation.z = side * -0.08;
    group.add(brow);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.055, 8), skinMat);
  nose.position.set(0, headY - 0.015, headRadius * 0.96);
  nose.rotation.x = Math.PI * 0.42;
  group.add(nose);

  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.014, 0.015), lipMat);
  mouth.position.set(0, headY - 0.075, headRadius * 0.91);
  group.add(mouth);

  // Hair cap, bangs & style
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(headRadius * 1.06, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
  hairCap.position.set(0, headY + 0.02, -0.01);
  hairCap.scale.set(0.96, 1.06, 0.98);
  group.add(hairCap);

  const bangs = new THREE.Mesh(new THREE.BoxGeometry(headRadius * 1.5, 0.06, 0.08), hairMat);
  bangs.position.set(0, headY + 0.11, headRadius * 0.72);
  bangs.rotation.x = 0.25;
  group.add(bangs);

  if (normalized.hairStyle === 'long') {
    const backHair = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.44, 14), hairMat);
    backHair.position.set(0, headY - 0.18, -0.09);
    backHair.scale.set(1.05, 1, 0.65);
    group.add(backHair);
  } else if (normalized.hairStyle === 'textured') {
    for (const [ox, oy, oz] of [[-0.14, 0.12, 0], [0.14, 0.12, 0], [0, 0.18, -0.04], [-0.12, 0.04, -0.12], [0.12, 0.04, -0.12]]) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), hairMat);
      puff.position.set(ox, headY + oy, oz);
      group.add(puff);
    }
  }

  if (typeof settings.npcHeight === 'number' && settings.npcHeight > 0) {
    const baseHeight = 1.75;
    const scale = settings.npcHeight / baseHeight;
    group.scale.setScalar(scale);
  }

  return group;
}

  return group;
}

export function createAvatarModel(source, settings = DEFAULT_PLAYER_SETTINGS) {
  const sourceRoot = source?.isObject3D ? source : source?.scene;
  const root = sourceRoot?.isObject3D ? cloneSkeleton(sourceRoot) : buildFallbackCharacterMesh(settings);
  root.name = 'Avatar personalizado';
  cloneMaterials(root);
  root.userData.avatarCustomization = collectParts(root);
  if (typeof settings.npcId === 'string') {
    root.userData.npcAppearancePreset = { ...settings };
  }
  applyAvatarCustomization(root, settings);
  return root;
}

export function createNpcAvatarModel(source, npcId) {
  const preset = NPC_AVATAR_PRESETS[npcId];
  if (!preset) throw new Error(`No existe una configuración de avatar para ${npcId}.`);
  return createAvatarModel(source, { ...preset, npcId });
}

export function applyAvatarCustomization(root, settings = DEFAULT_PLAYER_SETTINGS) {
  const customization = root?.userData?.avatarCustomization;
  if (!customization) return root;
  const normalized = normalizeSettings(settings);
  const { parts } = customization;

  applyVariant(parts, 'hair', normalized.hairStyle);
  applyVariant(parts, 'top', normalized.clothingIds.top);
  applyVariant(parts, 'bottom', normalized.clothingIds.bottom);

  for (const part of parts) {
    for (const material of part.materials) {
      const materialFamily = part.materialFamilies.find(entry => entry.material === material)?.family;
      const family = materialFamily || part.family;
      if (family === 'hair') tint(material, normalized.hairColor);
      else if (family === 'top' || family === 'bottom') tint(material, normalized.outfitColor);
      else if (family === 'skin') tint(material, normalized.skinTone);
    }
  }

  if (typeof settings.npcId !== 'string') {
    root.scale.set(normalized.weightScale, normalized.heightScale, normalized.weightScale);
  }
  root.userData.appearance = { ...normalized };
  return root;
}
