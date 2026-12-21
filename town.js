import * as THREE from 'three';

function addMesh(scene, geometry, material, position, world = null, solid = false) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    if (solid && world) world.addStaticMesh(mesh);
    return mesh;
}

function makeSign(scene, text, x, y, z, width = 5.4) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f7e6bd';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#8d5637';
    ctx.lineWidth = 12;
    ctx.strokeRect(7, 7, canvas.width - 14, canvas.height - 14);
    ctx.fillStyle = '#573a27';
    ctx.font = `bold ${text.length > 18 ? 37 : 50}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(width, 1.35), new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide }));
    sign.position.set(x, y, z);
    scene.add(sign);
}

function addRoad(scene, from, to, width, color = '#b6a082') {
    const dx = to[0] - from[0];
    const dz = to[1] - from[1];
    const length = Math.hypot(dx, dz);
    const road = new THREE.Mesh(new THREE.BoxGeometry(width, 0.035, length), new THREE.MeshStandardMaterial({ color, roughness: 1 }));
    road.position.set((from[0] + to[0]) / 2, 0.018, (from[1] + to[1]) / 2);
    road.rotation.y = Math.atan2(dx, dz);
    road.receiveShadow = true;
    scene.add(road);
}

function addBuilding(scene, world, { x, z, name, wallColor, roofColor, kind }) {
    const wall = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.9, flatShading: true });
    const wood = new THREE.MeshStandardMaterial({ color: '#825537', roughness: 0.9 });
    const roof = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.9, flatShading: true });
    const block = (size, position, material = wall, solid = true) => addMesh(scene, new THREE.BoxGeometry(...size), material, position, world, solid);

    // Open-front, open-roof storybook interiors stay readable in a third-person camera.
    block([12, 3.6, 0.45], [x, 1.8, z - 4.75]);
    block([0.45, 3.6, 9.1], [x - 5.8, 1.8, z - 0.2]);
    block([0.45, 3.6, 9.1], [x + 5.8, 1.8, z - 0.2]);
    block([2.35, 1.35, 0.45], [x - 4.65, 0.68, z + 4.15]);
    block([2.35, 1.35, 0.45], [x + 4.65, 0.68, z + 4.15]);
    block([3.1, 0.5, 0.5], [x, 3.35, z + 4.15], roof);
    // A timber storefront, glazed display windows, and a striped canopy make each shop feel lived in.
    const glass = new THREE.MeshStandardMaterial({ color: '#9bcbd0', roughness: 0.25, metalness: 0.08, transparent: true, opacity: 0.58 });
    for (const side of [-1, 1]) {
        block([0.2, 3.05, 0.24], [x + side * 5.55, 1.55, z + 4.18], wood, false);
        const windowX = x + side * 4.55;
        block([2.05, 1.2, 0.08], [windowX, 2.05, z + 4.4], glass, false);
        for (const y of [1.42, 2.68]) block([2.25, 0.12, 0.12], [windowX, y, z + 4.45], wood, false);
        for (const dx of [-1.08, 1.08]) block([0.12, 1.38, 0.12], [windowX + dx, 2.05, z + 4.45], wood, false);
    }
    block([12.3, 0.22, 4.2], [x, 4.05, z - 2.7], roof, false);
    for (const side of [-1, 1]) block([0.22, 0.18, 4.4], [x + side * 5.55, 3.8, z - 2.5], wood, false);
    block([12.2, 0.18, 0.22], [x, 3.8, z - 4.65], wood, false);
    makeSign(scene, name, x, 3.25, z + 4.43);
    const awningMats = [roof, new THREE.MeshStandardMaterial({ color: '#f4e5c7', roughness: 0.92 })];
    for (let stripe = 0; stripe < 8; stripe++) {
        const stripeX = x - 5.25 + stripe * 1.5;
        block([1.49, 0.15, 1.1], [stripeX, 2.98, z + 4.9], awningMats[stripe % 2], false);
        block([1.49, 0.2, 0.14], [stripeX, 2.88, z + 5.43], awningMats[stripe % 2], false);
    }

    if (kind === 'bakery') {
        block([4.5, 0.82, 1.1], [x, 0.45, z - 2.5], wood, true);
        block([4.5, 0.08, 0.08], [x, 0.9, z - 1.92], glass, false);
        const bread = new THREE.MeshStandardMaterial({ color: '#d99b4e', roughness: 0.85 });
        for (const offset of [-1.35, -0.45, 0.45, 1.35]) {
            const loaf = addMesh(scene, new THREE.SphereGeometry(0.28, 10, 8), bread, [x + offset, 1.0, z - 2.5]);
            loaf.scale.set(1.4, 0.7, 0.72);
        }
        const flourSack = new THREE.MeshStandardMaterial({ color: '#d9cbb0', roughness: 1 });
        for (const side of [-1, 1]) {
            const sack = addMesh(scene, new THREE.CylinderGeometry(0.32, 0.39, 0.75, 10), flourSack, [x + side * 4.35, 0.38, z - 1.25], world, true);
            sack.rotation.z = side * -0.08;
        }
    } else if (kind === 'market') {
        block([7.2, 0.78, 1.5], [x, 0.42, z - 2.5], wood, true);
        const produce = ['#d7a443', '#b94c3f', '#75a052', '#e8d7b6'];
        for (let i = 0; i < 8; i++) {
            const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 8), new THREE.MeshStandardMaterial({ color: produce[i % produce.length], roughness: 0.75 }));
            fruit.position.set(x - 2.9 + (i % 4) * 1.9, 0.96 + Math.floor(i / 4) * 0.08, z - 2.5 + (Math.floor(i / 4) - 0.5) * 0.42);
            scene.add(fruit);
        }
        for (const side of [-1, 1]) {
            addMesh(scene, new THREE.BoxGeometry(1, 0.72, 0.84), wood, [x + side * 4.2, 0.37, z - 1.2], world, true);
        }
    } else if (kind === 'library') {
        block([8.6, 2.2, 0.55], [x, 1.1, z - 4.35], wood, true);
        const bookColors = ['#c0603a', '#e0b64f', '#537c68', '#536c9b', '#8c5b86', '#e1d1ad'];
        for (let row = 0; row < 2; row++) {
            for (let i = 0; i < 10; i++) {
                const book = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.7, 0.16), new THREE.MeshStandardMaterial({ color: bookColors[(i + row * 2) % bookColors.length], roughness: 0.85 }));
                book.position.set(x - 3.9 + i * 0.86, 0.65 + row * 1.25, z - 3.95);
                scene.add(book);
            }
        }
        block([2.8, 0.14, 1.5], [x - 1.4, 0.92, z + 0.8], wood, true);
        for (const dx of [-1.15, 1.15]) for (const dz of [-0.5, 0.5]) block([0.12, 0.85, 0.12], [x - 1.4 + dx, 0.43, z + 0.8 + dz], wood, true);
        for (const side of [-1, 1]) block([0.52, 0.55, 0.52], [x - 1.4 + side * 2.15, 0.28, z + 0.8], wood, false);
    } else if (kind === 'apothecary') {
        const shelf = new THREE.MeshStandardMaterial({ color: '#704b38', roughness: 0.92 });
        const glassColors = ['#6eaa8b', '#dba95f', '#a76f92', '#7da9ba'];
        block([4.8, 0.18, 0.5], [x, 1.05, z - 4.05], shelf, true);
        block([4.8, 0.18, 0.5], [x, 2.1, z - 4.05], shelf, true);
        for (let row = 0; row < 2; row++) for (let column = 0; column < 6; column++) {
            const bottleX = x - 2 + column * 0.8;
            const bottleY = 1.35 + row * 1.05;
            const bottleMat = new THREE.MeshStandardMaterial({ color: glassColors[(row + column) % glassColors.length], roughness: 0.28, metalness: 0.05 });
            addMesh(scene, new THREE.CylinderGeometry(0.13, 0.16, 0.38, 8), bottleMat, [bottleX, bottleY, z - 3.72]);
            addMesh(scene, new THREE.CylinderGeometry(0.07, 0.08, 0.1, 8), wood, [bottleX, bottleY + 0.24, z - 3.72]);
        }
        block([4.8, 0.78, 1.05], [x, 0.42, z - 1.9], wood, true);
        const herb = new THREE.MeshStandardMaterial({ color: '#70915a', roughness: 1 });
        for (let index = 0; index < 5; index++) {
            const leaf = addMesh(scene, new THREE.SphereGeometry(0.16, 7, 5), herb, [x - 2.8 + index * 0.42, 2.8 + (index % 2) * 0.12, z - 4.08]);
            leaf.scale.set(0.55, 1.8, 0.6);
        }
    } else if (kind === 'smithy') {
        const iron = new THREE.MeshStandardMaterial({ color: '#4c4b49', roughness: 0.58, metalness: 0.6 });
        const soot = new THREE.MeshStandardMaterial({ color: '#48413c', roughness: 1 });
        const ember = new THREE.MeshStandardMaterial({ color: '#d85c2e', emissive: '#b43d12', emissiveIntensity: 0.55, roughness: 0.55 });
        block([2.2, 1.25, 1.6], [x - 2.6, 0.63, z - 3.15], soot, true);
        block([0.9, 0.45, 1.0], [x - 2.6, 1.45, z - 3.15], ember, true);
        block([0.82, 0.9, 0.68], [x + 1.5, 0.48, z - 2.7], iron, true);
        block([1.5, 0.18, 0.82], [x + 1.5, 0.98, z - 2.7], iron, true);
        block([0.48, 0.42, 0.62], [x + 1.5, 1.25, z - 2.7], iron, true);
        const toolWood = new THREE.MeshStandardMaterial({ color: '#805637', roughness: 0.9 });
        for (let index = 0; index < 3; index++) {
            const toolX = x + 3 + index * 0.48;
            addMesh(scene, new THREE.CylinderGeometry(0.055, 0.07, 1.15, 7), toolWood, [toolX, 1.0, z - 3.5], world, true);
            addMesh(scene, new THREE.BoxGeometry(0.42, 0.12, 0.14), iron, [toolX, 1.55, z - 3.5], world, true);
        }
        block([0.9, 1.5, 0.9], [x - 3.6, 3.35, z - 4.1], soot, true);
    } else if (kind === 'tailor') {
        const fabricColors = ['#c0603a', '#60834a', '#3b7890', '#d2aa58'];
        block([4.6, 0.8, 1.1], [x, 0.42, z - 2.2], wood, true);
        block([4.8, 0.16, 0.5], [x, 2.65, z - 4.05], wood, true);
        for (let index = 0; index < 4; index++) {
            const bolt = new THREE.MeshStandardMaterial({ color: fabricColors[index], roughness: 0.94 });
            addMesh(scene, new THREE.CylinderGeometry(0.22, 0.22, 0.84, 10), bolt, [x - 1.8 + index * 1.2, 1.9, z - 3.78], world, true);
        }
        const linen = new THREE.MeshStandardMaterial({ color: '#d9cbb0', roughness: 1 });
        for (const offset of [-1.6, 1.6]) {
            addMesh(scene, new THREE.CylinderGeometry(0.22, 0.32, 0.92, 9), linen, [x + offset, 1.43, z + 0.15], world, true);
            addMesh(scene, new THREE.SphereGeometry(0.2, 9, 7), linen, [x + offset, 2.02, z + 0.15], world, true);
            addMesh(scene, new THREE.CylinderGeometry(0.28, 0.28, 0.12, 10), wood, [x + offset, 0.94, z + 0.15], world, true);
        }
    } else {
        block([2.7, 0.76, 1.3], [x, 0.42, z - 2.6], wood, true);
        const barrelMat = new THREE.MeshStandardMaterial({ color: '#a97544', roughness: 0.9 });
        for (const side of [-1, 1]) addMesh(scene, new THREE.CylinderGeometry(0.46, 0.42, 1.1, 12), barrelMat, [x + side * 4.05, 0.55, z - 2.4], world, true);
        const tableMat = new THREE.MeshStandardMaterial({ color: '#9b6945', roughness: 0.92 });
        for (const side of [-1, 1]) {
            block([1.5, 0.13, 1.2], [x + side * 2.3, 0.82, z + 1.1], tableMat, true);
            for (const dx of [-0.58, 0.58]) for (const dz of [-0.42, 0.42]) block([0.1, 0.75, 0.1], [x + side * 2.3 + dx, 0.38, z + 1.1 + dz], wood, true);
            addMesh(scene, new THREE.CylinderGeometry(0.12, 0.1, 0.22, 10), new THREE.MeshStandardMaterial({ color: '#f3e7d0', roughness: 0.5 }), [x + side * 2.3, 1.0, z + 1.1], world, true);
        }
    }
}

function addTree(scene, x, z, scale = 1, fruitColor = null, world = null) {
    const trunk = new THREE.MeshStandardMaterial({ color: '#785137', roughness: 1, flatShading: true });
    const leaves = new THREE.MeshStandardMaterial({ color: '#608a4a', roughness: 1, flatShading: true });
    addMesh(scene, new THREE.CylinderGeometry(0.24 * scale, 0.34 * scale, 2.2 * scale, 7), trunk, [x, 1.1 * scale, z], world, true);
    const crown = addMesh(scene, new THREE.SphereGeometry(1.28 * scale, 9, 7), leaves, [x, 2.65 * scale, z]);
    crown.scale.set(1.05, 0.88, 1.0);
    if (fruitColor) {
        const fruit = new THREE.MeshStandardMaterial({ color: fruitColor, roughness: 0.7 });
        for (const [dx, dy, dz] of [[-0.55, 2.5, 0.48], [0.48, 2.85, -0.42], [0.52, 2.2, 0.32]]) {
            addMesh(scene, new THREE.SphereGeometry(0.16 * scale, 8, 6), fruit, [x + dx * scale, dy * scale, z + dz * scale]);
        }
    }
}

const flowerStemGeometry = new THREE.CylinderGeometry(0.025, 0.04, 1, 5);
const flowerPetalGeometry = new THREE.SphereGeometry(0.13, 6, 5);
const flowerCenterGeometry = new THREE.SphereGeometry(0.065, 6, 4);
const flowerLeafGeometry = new THREE.SphereGeometry(0.12, 6, 4);
const flowerStemMaterial = new THREE.MeshStandardMaterial({ color: '#5d804b', roughness: 1 });
const flowerCenterMaterial = new THREE.MeshStandardMaterial({ color: '#c17d3a', roughness: 0.9 });
const flowerLeafMaterial = new THREE.MeshStandardMaterial({ color: '#658c4c', roughness: 1 });
const flowerTransform = new THREE.Object3D();

function addFlowerPatch(scene, x, z, scale = 1, colorIndex = 0) {
    const colors = ['#f2cf54', '#ed9278', '#f3eee0', '#a990d0'];
    const flowerCount = 8;
    const petals = new THREE.InstancedMesh(flowerPetalGeometry, new THREE.MeshStandardMaterial({ color: colors[colorIndex % colors.length], roughness: 0.9 }), flowerCount * 5);
    const stems = new THREE.InstancedMesh(flowerStemGeometry, flowerStemMaterial, flowerCount);
    const centers = new THREE.InstancedMesh(flowerCenterGeometry, flowerCenterMaterial, flowerCount);
    const leaves = new THREE.InstancedMesh(flowerLeafGeometry, flowerLeafMaterial, flowerCount * 2);
    let petalIndex = 0;
    let leafIndex = 0;
    for (let index = 0; index < flowerCount; index++) {
        const angle = index * 2.399 + colorIndex * 0.73;
        const radius = (0.25 + (index % 4) * 0.32) * scale;
        const flowerX = x + Math.cos(angle) * radius;
        const flowerZ = z + Math.sin(angle) * radius;
        const height = (0.42 + (index % 3) * 0.13) * scale;
        flowerTransform.position.set(flowerX, height * 0.5, flowerZ);
        flowerTransform.rotation.set(0, 0, (index % 2 ? 0.05 : -0.05));
        flowerTransform.scale.set(scale, height, scale);
        flowerTransform.updateMatrix();
        stems.setMatrixAt(index, flowerTransform.matrix);
        flowerTransform.position.set(flowerX, height, flowerZ);
        flowerTransform.rotation.set(0, 0, 0);
        flowerTransform.scale.set(0.78 * scale, 0.55 * scale, 0.78 * scale);
        flowerTransform.updateMatrix();
        centers.setMatrixAt(index, flowerTransform.matrix);
        for (let petal = 0; petal < 5; petal++) {
            const petalAngle = petal / 5 * Math.PI * 2;
            flowerTransform.position.set(flowerX + Math.cos(petalAngle) * 0.15 * scale, height, flowerZ + Math.sin(petalAngle) * 0.15 * scale);
            flowerTransform.rotation.set(0, -petalAngle, 0);
            flowerTransform.scale.set(0.78 * scale, 0.5 * scale, 0.72 * scale);
            flowerTransform.updateMatrix();
            petals.setMatrixAt(petalIndex++, flowerTransform.matrix);
        }
        for (const side of [-1, 1]) {
            flowerTransform.position.set(flowerX + side * 0.11 * scale, height * 0.43, flowerZ);
            flowerTransform.rotation.set(0, side * 0.28, side * -0.24);
            flowerTransform.scale.set(1.4 * scale, 0.36 * scale, 0.65 * scale);
            flowerTransform.updateMatrix();
            leaves.setMatrixAt(leafIndex++, flowerTransform.matrix);
        }
    }
    for (const mesh of [petals, stems, centers, leaves]) {
        mesh.instanceMatrix.needsUpdate = true;
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        scene.add(mesh);
    }
}

function addGate(scene, world) {
    const stone = new THREE.MeshStandardMaterial({ color: '#cbb795', roughness: 1, flatShading: true });
    addMesh(scene, new THREE.BoxGeometry(0.9, 4.4, 0.9), stone, [-3.4, 2.2, -32], world, true);
    addMesh(scene, new THREE.BoxGeometry(0.9, 4.4, 0.9), stone, [3.4, 2.2, -32], world, true);
    addMesh(scene, new THREE.BoxGeometry(7.6, 0.75, 1), stone, [0, 4.2, -32], world, true);
    makeSign(scene, 'RUTA DEL VALLE', 0, 3.7, -31.42);
}

function addBusStation(scene, world) {
    const stone = new THREE.MeshStandardMaterial({ color: '#d2c19f', roughness: 0.9, flatShading: true });
    const wood = new THREE.MeshStandardMaterial({ color: '#775338', roughness: 0.92 });
    const roof = new THREE.MeshStandardMaterial({ color: '#527b85', roughness: 0.82, flatShading: true });
    const signBoard = new THREE.MeshStandardMaterial({ color: '#f1dfb9', roughness: 0.88 });
    const x = 6.5;
    const z = 15;

    addMesh(scene, new THREE.BoxGeometry(11, 0.12, 8), stone, [x, 0.04, z]);
    for (const postX of [x - 4, x + 4]) for (const postZ of [z - 2.6, z + 2.6]) {
        addMesh(scene, new THREE.BoxGeometry(0.32, 3.05, 0.32), wood, [postX, 1.53, postZ], world, true);
    }
    addMesh(scene, new THREE.BoxGeometry(8.5, 0.38, 5.8), roof, [x, 3.25, z], world, true);
    const benchZ = z + 1.85;
    addMesh(scene, new THREE.BoxGeometry(3.35, 0.24, 0.7), wood, [x, 0.82, benchZ], world, true);
    for (const legX of [x - 1.45, x + 1.45]) addMesh(scene, new THREE.BoxGeometry(0.2, 0.78, 0.2), wood, [legX, 0.4, benchZ], world, true);
    const stationSignZ = z - 3.0;
    addMesh(scene, new THREE.BoxGeometry(6.2, 0.22, 0.26), wood, [x, 4.02, stationSignZ], world, true);
    addMesh(scene, new THREE.BoxGeometry(6.2, 1.05, 0.22), signBoard, [x, 4.67, stationSignZ], world, true);
    makeSign(scene, 'ESTACIÓN DE AUTOBUSES', x, 4.65, stationSignZ + 0.13, 6.0);

    const lane = new THREE.MeshStandardMaterial({ color: '#e5d5af', roughness: 0.95 });
    addMesh(scene, new THREE.BoxGeometry(8.5, 0.045, 0.22), lane, [x, 0.11, z - 4.25]);
    const marker = new THREE.MeshStandardMaterial({ color: '#4d8990', roughness: 0.85 });
    const markerX = x - 4.5;
    const markerZ = z - 4.2;
    addMesh(scene, new THREE.BoxGeometry(0.22, 1.5, 0.22), wood, [markerX, 0.75, markerZ], world, true);
    addMesh(scene, new THREE.BoxGeometry(1.3, 0.9, 0.16), marker, [markerX, 1.82, markerZ], world, true);
    makeSign(scene, 'VALLE', markerX, 1.82, markerZ + 0.09, 1.1);
}

export function buildTown(scene, world, texLoader) {
    const cobble = texLoader.load('assets/cobble.webp');
    cobble.colorSpace = THREE.SRGBColorSpace;
    cobble.wrapS = cobble.wrapT = THREE.RepeatWrapping;
    cobble.repeat.set(40, 68);
    const ground = new THREE.Mesh(new THREE.BoxGeometry(200, 1, 340), new THREE.MeshStandardMaterial({ map: cobble }));
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    scene.add(ground);
    world.addStaticMesh(ground);

    const fountainStone = new THREE.MeshStandardMaterial({ color: '#d8ccb0', roughness: 0.82, flatShading: true });
    const fountainWater = new THREE.MeshStandardMaterial({ color: '#55bddd', roughness: 0.18, metalness: 0.1, transparent: true, opacity: 0.92 });
    addMesh(scene, new THREE.CylinderGeometry(2.3, 2.3, 0.2, 32), fountainStone, [0, 0.1, 0], world, true);
    const basinWall = addMesh(scene, new THREE.CylinderGeometry(2.14, 2.3, 0.86, 32, 1, true), fountainStone, [0, 0.52, 0]);
    world.addStaticMesh(basinWall);
    const lowerRim = addMesh(scene, new THREE.TorusGeometry(2.13, 0.14, 9, 32), fountainStone, [0, 0.95, 0]);
    lowerRim.rotation.x = Math.PI / 2;
    addMesh(scene, new THREE.CylinderGeometry(1.98, 1.98, 0.05, 32), fountainWater, [0, 0.56, 0]);
    addMesh(scene, new THREE.CylinderGeometry(0.56, 0.76, 0.34, 16), fountainStone, [0, 1.08, 0], world, true);
    addMesh(scene, new THREE.CylinderGeometry(0.3, 0.42, 1.08, 12), fountainStone, [0, 1.74, 0], world, true);
    addMesh(scene, new THREE.CylinderGeometry(0.72, 0.94, 0.34, 24, 1, true), fountainStone, [0, 2.32, 0]);
    const upperRim = addMesh(scene, new THREE.TorusGeometry(0.73, 0.11, 8, 24), fountainStone, [0, 2.49, 0]);
    upperRim.rotation.x = Math.PI / 2;
    addMesh(scene, new THREE.CylinderGeometry(0.7, 0.7, 0.04, 24), fountainWater, [0, 2.34, 0]);
    addMesh(scene, new THREE.SphereGeometry(0.16, 12, 8), fountainStone, [0, 2.68, 0]);
    const fountainStreamMaterial = new THREE.MeshStandardMaterial({ color: '#8fe3ef', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.82 });
    for (const [x, z] of [[1.42, 0], [-1.42, 0], [0, 1.42], [0, -1.42]]) {
        const stream = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 2.38, 0),
            new THREE.Vector3(x * 0.38, 1.95, z * 0.38),
            new THREE.Vector3(x * 0.76, 1.16, z * 0.76),
            new THREE.Vector3(x, 0.61, z)
        ]);
        addMesh(scene, new THREE.TubeGeometry(stream, 14, 0.045, 6, false), fountainStreamMaterial, [0, 0, 0]);
    }

    const houseColors = ['#f3e6cc', '#efd2b0', '#f6efe0'];
    for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2;
        const house = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(6, 5, 5), new THREE.MeshStandardMaterial({ color: houseColors[i % 3], roughness: 0.9 }));
        body.position.y = 2.5;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(4.5, 2, 4), new THREE.MeshStandardMaterial({ color: '#c0603a', roughness: 1 }));
        roof.position.y = 6;
        roof.rotation.y = Math.PI / 4;
        house.add(body, roof);
        house.position.set(Math.cos(angle) * 22, 0, Math.sin(angle) * 22);
        house.lookAt(0, 0, 0);
        body.castShadow = true;
        scene.add(house);
        house.updateMatrixWorld(true);
        world.addStaticMesh(body);
    }

    // Cobblestone streets connect the plaza with the town's shops and the road out of town.
    addRoad(scene, [0, 0], [33, -14], 3.3);
    addRoad(scene, [0, 0], [-33, -14], 3.3);
    addRoad(scene, [0, 0], [33, 13], 3.3);
    addRoad(scene, [0, 0], [-33, 13], 3.3);
    addRoad(scene, [33, 13], [33, 32], 3.1);
    addRoad(scene, [-33, 13], [-33, 32], 3.1);
    addRoad(scene, [-12, 18], [-12, 35], 3.1);
    addRoad(scene, [0, 0], [-12, 18], 3.1);
    addRoad(scene, [-12, 35], [0, 35], 3.1);
    addRoad(scene, [0, 35], [33, 32], 3.1);
    addRoad(scene, [0, 0], [0, -47], 3.6, '#b39b78');
    addRoad(scene, [0, 0], [0, 46], 3.6, '#b39b78');

    addBuilding(scene, world, { x: 33, z: -14, name: 'PANADERÍA', wallColor: '#f1d7b1', roofColor: '#bc6140', kind: 'bakery' });
    addBuilding(scene, world, { x: -33, z: -14, name: 'BIBLIOTECA', wallColor: '#e4d5bd', roofColor: '#718a71', kind: 'library' });
    addBuilding(scene, world, { x: 33, z: 13, name: 'POSADA', wallColor: '#efd9bb', roofColor: '#89638c', kind: 'inn' });
    addBuilding(scene, world, { x: -33, z: 13, name: 'MERCADO', wallColor: '#f0dfad', roofColor: '#718d61', kind: 'market' });
    addBuilding(scene, world, { x: -33, z: 32, name: 'BOTICA', wallColor: '#d9e5d0', roofColor: '#638674', kind: 'apothecary' });
    addBuilding(scene, world, { x: 0, z: 35, name: 'HERRERÍA', wallColor: '#cfc6b8', roofColor: '#675b52', kind: 'smithy' });
    addBuilding(scene, world, { x: 33, z: 32, name: 'SASTRERÍA', wallColor: '#eee0c8', roofColor: '#8e6884', kind: 'tailor' });
    addBusStation(scene, world);

    // The orchard is a walkable place beyond the northern town gate.
    addGate(scene, world);
    for (const [x, z, scale] of [[-43, -39, 1.1], [-29, -40, 1], [-44, -49, 0.92], [-31, -50, 1.05], [-37, -32, 0.95]]) {
        addTree(scene, x, z, scale, '#c84f3a', world);
    }
    const orchardSign = new THREE.MeshStandardMaterial({ color: '#d9bd81', roughness: 0.9 });
    addMesh(scene, new THREE.BoxGeometry(3.4, 0.18, 0.35), orchardSign, [-36, 1.35, -31], world, true);

    // A broad shallow river and simple plank crossing create a second outdoor destination.
    addMesh(scene, new THREE.BoxGeometry(132, 0.07, 10), new THREE.MeshStandardMaterial({ color: '#61b6cd', roughness: 0.2, metalness: 0.08 }), [0, 0.015, 54]);
    const invisibleBarrier = new THREE.MeshBasicMaterial({ visible: false });
    for (const x of [-34, 34]) addMesh(scene, new THREE.BoxGeometry(64, 0.5, 10), invisibleBarrier, [x, 0.015, 54], world, true);
    addMesh(scene, new THREE.BoxGeometry(132, 0.045, 1), new THREE.MeshStandardMaterial({ color: '#d0bc93', roughness: 1 }), [0, 0.035, 48.65]);
    addMesh(scene, new THREE.BoxGeometry(132, 0.045, 1), new THREE.MeshStandardMaterial({ color: '#d0bc93', roughness: 1 }), [0, 0.035, 59.25]);
    const plank = new THREE.MeshStandardMaterial({ color: '#8b5c3c', roughness: 1 });
    for (let i = 0; i < 9; i++) addMesh(scene, new THREE.BoxGeometry(3.1, 0.16, 0.82), plank, [0, 0.105, 49.5 + i * 1.12], world, true);
    for (const x of [-1.5, 1.5]) addMesh(scene, new THREE.BoxGeometry(0.18, 0.3, 10.2), plank, [x, 0.26, 54], world, true);

    // A few pines and warm path stones frame the trail, without creating hard-to-see barriers.
    const pineMat = new THREE.MeshStandardMaterial({ color: '#52745d', roughness: 1, flatShading: true });
    const pineTrunk = new THREE.MeshStandardMaterial({ color: '#705038', roughness: 1 });
    for (const [x, z] of [[-10, -48], [10, -51], [-14, -57], [13, -58], [-18, -52], [19, -55], [-21, -65], [20, -68], [-19, -78], [20, -80], [-20, -101], [20, -104], [-16, -112], [17, -115]]) {
        addMesh(scene, new THREE.CylinderGeometry(0.2, 0.28, 2.2, 7), pineTrunk, [x, 1.1, z], world, true);
        const pine = addMesh(scene, new THREE.ConeGeometry(1.7, 4.2, 7), pineMat, [x, 3.4, z]);
        pine.castShadow = true;
    }
    for (const [x, z, color] of [
        [-6.5, -55, 0], [7.5, -59, 1], [-6.5, -64, 2], [7, -67, 0],
        [-6, -78, 1], [7, -79, 3], [-6, -84, 2], [7, -84, 0],
        [-6, -99, 3], [7, -99, 1], [-6, -106, 0], [7, -108, 2], [-6, -115, 1], [7, -114, 3]
    ]) addFlowerPatch(scene, x, z, 0.9, color);
    for (const [x, z, color] of [[-15, -35, 0], [15, -35, 1], [-25, 15, 2], [25, 16, 3]]) addFlowerPatch(scene, x, z, 1, color);
    const riverLabel = new THREE.MeshStandardMaterial({ color: '#f3e3bd', roughness: 1 });
    addMesh(scene, new THREE.BoxGeometry(3.8, 0.16, 0.35), riverLabel, [12, 1.35, 46]);
    addValleyVillage(scene, world);
}

function addValleyVillage(scene, world) {
    const pathColor = '#bca984';
    const invisibleRiverBarrier = new THREE.MeshBasicMaterial({ visible: false });
    for (const [from, to, width] of [
        [[0, -47], [0, -60], 3.6],
        [[0, -60], [6, -72], 3.6],
        [[6, -72], [6, -82], 3.6],
        [[6, -82], [0, -91], 3.8],
        [[0, -91], [0, -105], 3.8],
        [[0, -105], [0, -115], 4.2]
    ]) addRoad(scene, from, to, width, pathColor);

    // The stream spans the whole playable valley; the timber bridge marks the safe crossing.
    const stream = new THREE.MeshStandardMaterial({ color: '#6bb9c7', roughness: 0.2, metalness: 0.08 });
    addMesh(scene, new THREE.BoxGeometry(200, 0.08, 3.4), stream, [0, 0.015, -91]);
    for (const x of [-51.825, 51.825]) addMesh(scene, new THREE.BoxGeometry(97.3, 0.5, 3.4), invisibleRiverBarrier, [x, 0.015, -91], world, true);
    const bridgeWood = new THREE.MeshStandardMaterial({ color: '#85563a', roughness: 0.92 });
    addMesh(scene, new THREE.BoxGeometry(4.7, 0.12, 8.2), bridgeWood, [0, 0.06, -91], world, true);
    for (let i = 0; i < 8; i++) addMesh(scene, new THREE.BoxGeometry(4.5, 0.035, 0.12), new THREE.MeshStandardMaterial({ color: i % 2 ? '#a77850' : '#765039', roughness: 1 }), [0, 0.135, -94.55 + i * 1.02], world, true);
    for (const x of [-2.3, 2.3]) {
        addMesh(scene, new THREE.BoxGeometry(0.16, 0.62, 8.2), bridgeWood, [x, 0.38, -91], world, true);
        for (const z of [-94.4, -91, -87.6]) addMesh(scene, new THREE.BoxGeometry(0.22, 0.88, 0.22), bridgeWood, [x, 0.48, z], world, true);
    }

    // A second gate and a sign mark arrival in the Valley of Words.
    const gateStone = new THREE.MeshStandardMaterial({ color: '#c7b58e', roughness: 1, flatShading: true });
    for (const x of [-4.7, 4.7]) addMesh(scene, new THREE.BoxGeometry(0.75, 4.2, 0.75), gateStone, [x, 2.1, -108], world, true);
    addMesh(scene, new THREE.BoxGeometry(10.1, 0.72, 0.85), gateStone, [0, 4.1, -108], world, true);
    makeSign(scene, 'PUEBLO DEL VALLE', 0, 3.65, -107.52);

    // Dense roadside groves frame the winding route while leaving a clear corridor for the path.
    for (const [x, z, scale] of [
        [-18, -68, 0.82], [14, -69, 1], [-14, -82, 1.05], [14, -85, 0.9], [-13, -99, 0.95], [13, -101, 1.08],
        [-24, -55, 0.92], [24, -57, 1.05], [-22, -63, 0.9], [21, -64, 1],
        [-25, -73, 1.08], [24, -75, 0.94], [-20, -87, 1], [20, -87, 1.05],
        [-24, -96, 1.02], [23, -97, 0.94], [-22, -106, 0.92], [21, -108, 1.08],
        [-15, -117, 0.92], [15, -118, 1]
    ]) {
        addTree(scene, x, z, scale, z < -80 ? '#c84f3a' : null, world);
    }
    const lanternMat = new THREE.MeshStandardMaterial({ color: '#775338', roughness: 0.9 });
    const lanternGlass = new THREE.MeshStandardMaterial({ color: '#f0bd62', emissive: '#6a3510', emissiveIntensity: 0.25, roughness: 0.4 });
    for (const [x, z] of [[-5.2, -62], [11.2, -78], [-5.2, -102]]) {
        addMesh(scene, new THREE.CylinderGeometry(0.09, 0.12, 2.8, 8), lanternMat, [x, 1.4, z], world, true);
        addMesh(scene, new THREE.BoxGeometry(0.46, 0.55, 0.42), lanternGlass, [x, 2.72, z]);
        addMesh(scene, new THREE.ConeGeometry(0.36, 0.24, 8), lanternMat, [x, 3.1, z]);
    }

    const centerZ = -122;
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, 0.1, 32), new THREE.MeshStandardMaterial({ color: '#d8c9aa', roughness: 1, flatShading: true }));
    plaza.position.set(0, 0.025, centerZ);
    plaza.receiveShadow = true;
    scene.add(plaza);
    const wellStone = new THREE.MeshStandardMaterial({ color: '#d5c7a8', roughness: 0.9, flatShading: true });
    const wellWater = new THREE.MeshStandardMaterial({ color: '#53a9b9', roughness: 0.22, metalness: 0.1 });
    addMesh(scene, new THREE.CylinderGeometry(1.72, 1.72, 0.2, 20), wellStone, [0, 0.1, centerZ], world, true);
    const wellWall = addMesh(scene, new THREE.CylinderGeometry(1.42, 1.6, 0.82, 20, 1, true), wellStone, [0, 0.56, centerZ]);
    world.addStaticMesh(wellWall);
    const wellLip = addMesh(scene, new THREE.TorusGeometry(1.42, 0.12, 8, 24), wellStone, [0, 0.98, centerZ]);
    wellLip.rotation.x = Math.PI / 2;
    addMesh(scene, new THREE.CylinderGeometry(1.29, 1.29, 0.04, 20), wellWater, [0, 0.55, centerZ]);
    const wellWood = new THREE.MeshStandardMaterial({ color: '#775338', roughness: 0.95 });
    for (const x of [-1.62, 1.62]) addMesh(scene, new THREE.BoxGeometry(0.2, 2.5, 0.2), wellWood, [x, 2.12, centerZ], world, true);
    addMesh(scene, new THREE.BoxGeometry(3.45, 0.2, 0.2), wellWood, [0, 3.25, centerZ], world, true);
    const wellRoof = addMesh(scene, new THREE.ConeGeometry(1.85, 1.05, 4), new THREE.MeshStandardMaterial({ color: '#a85d46', roughness: 0.94, flatShading: true }), [0, 3.9, centerZ]);
    wellRoof.rotation.y = Math.PI / 4;
    const bellTower = new THREE.MeshStandardMaterial({ color: '#855e43', roughness: 0.9 });
    addMesh(scene, new THREE.BoxGeometry(1.05, 5.3, 1.05), bellTower, [8, 2.65, -132], world, true);
    addMesh(scene, new THREE.BoxGeometry(2.25, 0.3, 2.25), new THREE.MeshStandardMaterial({ color: '#bd7552', roughness: 0.92 }), [8, 5.18, -132], world, true);
    addMesh(scene, new THREE.ConeGeometry(1.75, 2.2, 4), new THREE.MeshStandardMaterial({ color: '#557b70', roughness: 0.95, flatShading: true }), [8, 6.35, -132]);
    addMesh(scene, new THREE.SphereGeometry(0.42, 12, 9), new THREE.MeshStandardMaterial({ color: '#d2a348', metalness: 0.35, roughness: 0.48 }), [8, 4.28, -131.35]);
    addBuilding(scene, world, { x: -27, z: centerZ, name: 'MERCADO DE LA LOMA', wallColor: '#efd9b7', roofColor: '#c17551', kind: 'market' });
    addBuilding(scene, world, { x: 27, z: centerZ, name: 'CASA DE PALABRAS', wallColor: '#e8dfc7', roofColor: '#697f78', kind: 'library' });
    addRoad(scene, [-2, -115], [-22, -115], 3.2, pathColor);
    addRoad(scene, [2, -115], [22, -115], 3.2, pathColor);
    addRoad(scene, [-12, -132], [-50, -137], 3.2, pathColor);
    addRoad(scene, [12, -132], [50, -137], 3.2, pathColor);
    addRoad(scene, [0, -134], [0, -144], 3.2, pathColor);
    addBuilding(scene, world, { x: -50, z: -143, name: 'PANADERÍA', wallColor: '#f1d7b1', roofColor: '#bc6140', kind: 'bakery' });
    addBuilding(scene, world, { x: 50, z: -143, name: 'BOTICA', wallColor: '#d9e5d0', roofColor: '#638674', kind: 'apothecary' });
    addBuilding(scene, world, { x: 0, z: -151, name: 'POSADA', wallColor: '#efd9bb', roofColor: '#89638c', kind: 'inn' });

    const houseColors = ['#ecd6b5', '#e7e1cb', '#f0d0b6', '#e4d5c2', '#efe3ca', '#d8e2d2'];
    const roofColors = ['#a85d46', '#70836e', '#bd8750', '#8c637c', '#ad654a', '#6a806c'];
    const homes = [[-46, -122], [46, -122], [-37, -144], [37, -144], [-13, -160], [13, -160]];
    homes.forEach(([x, z], index) => {
        const home = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.2, 5.2), new THREE.MeshStandardMaterial({ color: houseColors[index], roughness: 0.92, flatShading: true }));
        body.position.y = 2.1;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(4.1, 2.2, 4), new THREE.MeshStandardMaterial({ color: roofColors[index], roughness: 0.95, flatShading: true }));
        roof.position.y = 5.25;
        roof.rotation.y = Math.PI / 4;
        home.add(body, roof);
        home.position.set(x, 0, z);
        scene.add(home);
        home.updateMatrixWorld(true);
        world.addStaticMesh(body);
        const door = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.8, 0.12), new THREE.MeshStandardMaterial({ color: '#775039', roughness: 0.9 }));
        door.position.set(x, 0.9, z + 2.66);
        scene.add(door);
        for (const side of [-1, 1]) {
            const window = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.9, 0.1), new THREE.MeshStandardMaterial({ color: '#9ac4c4', roughness: 0.32, metalness: 0.04 }));
            window.position.set(x + side * 1.65, 2.55, z + 2.68);
            scene.add(window);
        }
    });
}
