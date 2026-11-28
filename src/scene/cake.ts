import * as THREE from 'three';
import { SPRINKLE_COLORS, materials } from './materials';
import { createCherry, createMacaron, createRosette } from './pieces';

const RADIUS = 2;
const TOP_HEIGHT = 0.22;
const LAYERS = [
  { height: 0.55, material: materials.sponge },
  { height: 0.14, material: materials.jam },
  { height: 0.55, material: materials.sponge },
  { height: 0.2, material: materials.cream },
  { height: 0.55, material: materials.sponge },
];

export interface CakeLayer {
  object: THREE.Object3D;
  restY: number;
}

const ring = (count: number, radius: number, place: (x: number, z: number, angle: number, i: number) => void) => {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    place(Math.cos(angle) * radius, Math.sin(angle) * radius, angle, i);
  }
};

const buildTopping = () => {
  const top = new THREE.Group();
  const surface = TOP_HEIGHT / 2;

  const glaze = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS + 0.04, RADIUS + 0.04, TOP_HEIGHT, 96), materials.glaze);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(RADIUS + 0.02, 0.06, 16, 120), materials.glaze);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = surface;
  glaze.castShadow = true;
  top.add(glaze, lip);

  ring(26, RADIUS + 0.03, (x, z) => {
    const length = 0.25 + Math.random() * 0.75;
    const drip = new THREE.Mesh(new THREE.CapsuleGeometry(0.075 + Math.random() * 0.03, length, 6, 12), materials.glaze);
    drip.position.set(x, -length / 2, z);
    drip.castShadow = true;
    top.add(drip);
  });

  ring(14, 1.72, (x, z) => {
    const rosette = createRosette();
    rosette.position.set(x, surface, z);
    top.add(rosette);
  });

  ring(7, 1.3, (x, z, angle) => {
    const cherry = createCherry();
    cherry.position.set(x, surface + 0.16, z);
    cherry.rotation.y = -angle + Math.PI / 2;
    top.add(cherry);
  });

  const pearl = new THREE.SphereGeometry(0.045, 16, 12);
  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2, r = 0.55 + Math.random() * 0.45;
    const bead = new THREE.Mesh(pearl, materials.gold);
    bead.position.set(Math.cos(angle) * r, surface + 0.04, Math.sin(angle) * r);
    top.add(bead);
  }
  const sprinkles = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.018, 0.07, 4, 6), materials.sprinkle, 260);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < sprinkles.count; i++) {
    const r = Math.sqrt(Math.random()) * (RADIUS - 0.15), angle = Math.random() * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * r, surface + 0.02, Math.sin(angle) * r);
    dummy.rotation.set(Math.PI / 2, 0, Math.random() * Math.PI);
    dummy.updateMatrix();
    sprinkles.setMatrixAt(i, dummy.matrix);
    sprinkles.setColorAt(i, SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]);
  }
  top.add(sprinkles);

  [0xf39cb0, 0xa9c98a, 0xf6dc7c].forEach((color, i) => {
    const macaron = createMacaron(color, 0.26);
    const angle = (i / 3) * Math.PI * 2;
    macaron.position.set(Math.cos(angle) * 0.22, surface + 0.28, Math.sin(angle) * 0.22);
    macaron.rotation.set(Math.PI / 2 - 0.25, 0, angle);
    macaron.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), -angle);
    top.add(macaron);
  });

  return top;
};

const buildStand = () => {
  const stand = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.5, 0.1, 96), materials.porcelain);
  plate.position.y = 0.05;
  plate.castShadow = plate.receiveShadow = true;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.9, 0.9, 64), materials.porcelain);
  foot.position.y = -0.45;
  foot.castShadow = true;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.12 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.9;
  floor.receiveShadow = true;
  return stand.add(plate, foot, floor);
};

export const createCake = () => {
  const group = new THREE.Group();
  const layers: CakeLayer[] = [];

  let y = 0.12;
  for (const { height, material } of LAYERS) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(RADIUS, RADIUS, height, 96), material);
    mesh.position.y = y + height / 2;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    layers.push({ object: mesh, restY: mesh.position.y });
    y += height;
  }

  ring(28, RADIUS + 0.05, (x, z) => {
    const rosette = createRosette();
    rosette.position.set(x, 0.1, z);
    rosette.scale.setScalar(0.8);
    group.add(rosette);
  });

  const top = buildTopping();
  top.position.y = y + TOP_HEIGHT / 2;
  group.add(top);
  layers.push({ object: top, restY: top.position.y });

  group.add(buildStand());
  return { group, layers };
};
