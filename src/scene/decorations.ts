import * as THREE from 'three';
import { SPRINKLE_COLORS, materials } from './materials';
import { createMacaron } from './pieces';

export interface Pointer { x: number; y: number }

const MACARONS = [
  { color: '#a9c98a', at: [-4.4, 3.2, -1.5] },
  { color: '#f39cb0', at: [4.6, 3.6, -2] },
  { color: '#f6dc7c', at: [-5, -0.6, 0.5] },
  { color: '#8b5a43', at: [5.3, 0.2, -0.5] },
  { color: '#f7c7a3', at: [-3.2, 4.8, -4] },
  { color: '#b9e0d6', at: [3.6, -1.3, 1.2] },
] as const;

export const createFloatingMacarons = (scene: THREE.Scene) => {
  const items = MACARONS.map(({ color, at }) => {
    const object = createMacaron(color);
    object.rotation.set(Math.random() * 1.2, Math.random() * 6, Math.random() * 0.8);
    scene.add(object);
    return { object, rest: new THREE.Vector3(...at), speed: 0.6 + Math.random() * 0.6, spin: new THREE.Vector2(Math.random() * 0.3, Math.random() * 0.4) };
  });

  return (time: number, delta: number, pointer: Pointer, scale: number) => {
    items.forEach(({ object, rest, speed, spin }, i) => {
      object.position.set(
        rest.x - pointer.x * (0.6 + i * 0.1),
        rest.y + Math.sin(time * speed + i) * 0.25 - pointer.y * 0.4,
        rest.z,
      );
      object.rotation.x += spin.x * delta;
      object.rotation.y += spin.y * delta;
      object.scale.setScalar(scale);
    });
  };
};

export const createFallingSprinkles = (scene: THREE.Scene, count: number) => {
  const mesh = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.03, 0.12, 4, 6), materials.sprinkle, count);
  const dummy = new THREE.Object3D();
  const spawnX = () => (Math.random() - 0.5) * 18;
  const particles = Array.from({ length: count }, (_, i) => {
    mesh.setColorAt(i, SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]);
    return { x: spawnX(), y: Math.random() * 14 - 4, z: (Math.random() - 0.5) * 8 - 2, fall: 0.4 + Math.random() * 0.8, spin: Math.random() * 6, spinSpeed: (Math.random() - 0.5) * 4 };
  });
  scene.add(mesh);

  return (delta: number, scale: number) => {
    particles.forEach((p, i) => {
      p.y -= p.fall * delta;
      p.spin += p.spinSpeed * delta;
      if (p.y < -6) {
        p.y = 9;
        p.x = spawnX();
      }
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.spin, p.spin * 0.7, p.spin * 0.3);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
};
