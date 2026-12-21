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
  const skinMat = new THREE.MeshStandardMaterial({ color: normalized.skinTone, roughness: 0.75 });
  const topMat = new THREE.MeshStandardMaterial({ color: normalized.outfitColor, roughness: 0.8 });
  const bottomMat = new THREE.MeshStandardMaterial({ color: '#394658', roughness: 0.85 });
  const hairMat = new THREE.MeshStandardMaterial({ color: normalized.hairColor, roughness: 0.9 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.68, 12), topMat);
  body.position.y = 0.96;
  body.castShadow = true;
  group.add(body);

  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.62, 12), bottomMat);
  legs.position.y = 0.31;
  legs.castShadow = true;
  group.add(legs);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), skinMat);
  head.position.y = 1.52;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.225, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hair.position.y = 1.55;
  group.add(hair);

  if (normalized.hairStyle === 'long') {
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.14), hairMat);
    backHair.position.set(0, 1.38, -0.15);
    group.add(backHair);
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
