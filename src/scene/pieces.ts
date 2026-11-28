import * as THREE from 'three';
import { macaronMaterial, materials } from './materials';

const castShadows = (object: THREE.Object3D) => {
  object.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.castShadow = true;
  });
  return object;
};

export const createMacaron = (color: number | string, radius = 0.42) => {
  const shell = new THREE.SphereGeometry(radius, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  const material = macaronMaterial(color);
  const top = new THREE.Mesh(shell, material);
  top.scale.y = 0.55;
  top.position.y = radius * 0.24;
  const bottom = new THREE.Mesh(shell, material);
  bottom.scale.y = -0.55;
  bottom.position.y = -radius * 0.24;
  const foot = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.95, radius * 0.12, 10, 48), material);
  foot.rotation.x = Math.PI / 2;
  foot.position.y = radius * 0.19;
  const footBottom = foot.clone();
  footBottom.position.y = -radius * 0.19;
  const filling = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.86, radius * 0.86, radius * 0.29, 40), materials.macaronFilling);
  return castShadows(new THREE.Group().add(top, bottom, foot, footBottom, filling));
};

const cherryBody = (() => {
  const geometry = new THREE.SphereGeometry(0.17, 24, 16);
  const position = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i);
    if (y > 0.12) position.setY(i, y - (y - 0.12) * 1.4);
  }
  geometry.computeVertexNormals();
  return geometry;
})();
const cherryStem = new THREE.TubeGeometry(
  new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.12, 0), new THREE.Vector3(0.03, 0.3, 0),
    new THREE.Vector3(0.12, 0.46, 0.02), new THREE.Vector3(0.22, 0.55, 0.03),
  ]),
  20, 0.012, 6,
);
export const createCherry = () => {
  const body = new THREE.Mesh(cherryBody, materials.cherry);
  body.scale.set(1, 0.92, 1);
  return castShadows(new THREE.Group().add(body, new THREE.Mesh(cherryStem, materials.stem)));
};

export const rosetteGeometry = (() => {
  const shape = new THREE.Shape();
  for (let i = 0; i <= 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 0.12 : 0.19;
    if (i === 0) shape.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
    else shape.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  const depth = 0.36;
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, steps: 14, bevelEnabled: false });
  const position = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const t = position.getZ(i) / depth;
    const scale = 1 - t * 0.92;
    const twist = t * 2.4;
    const x = position.getX(i) * scale;
    const y = position.getY(i) * scale;
    position.setXYZ(i, x * Math.cos(twist) - y * Math.sin(twist), x * Math.sin(twist) + y * Math.cos(twist), position.getZ(i));
  }
  geometry.rotateX(-Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
})();
export const createRosette = () => castShadows(new THREE.Mesh(rosetteGeometry, materials.whipped));
