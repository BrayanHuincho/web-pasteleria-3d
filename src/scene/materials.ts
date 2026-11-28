import * as THREE from 'three';

const crumbTexture = (base: string, crumbs: string) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5000; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? crumbs : 'rgba(255,255,255,.18)';
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, Math.random() * 2.6 + 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const spongeTexture = crumbTexture('#f1cf8f', 'rgba(170,110,40,.35)');
const sheen = (color: number) => new THREE.Color(color);

export const materials = {
  sponge: new THREE.MeshStandardMaterial({ map: spongeTexture, bumpMap: spongeTexture, bumpScale: 0.25, roughness: 0.95 }),
  cream: new THREE.MeshPhysicalMaterial({ color: 0xfffaf2, roughness: 0.55, sheen: 0.6, sheenColor: sheen(0xffffff) }),
  whipped: new THREE.MeshPhysicalMaterial({ color: 0xfff8ef, roughness: 0.5, sheen: 0.7, sheenColor: sheen(0xffffff) }),
  jam: new THREE.MeshPhysicalMaterial({ color: 0xb3203c, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
  glaze: new THREE.MeshPhysicalMaterial({ color: 0xf28aa0, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15, sheen: 0.4, sheenColor: sheen(0xffc9d4) }),
  cherry: new THREE.MeshPhysicalMaterial({ color: 0x9e0f2a, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.3, sheenColor: sheen(0xff6a80) }),
  stem: new THREE.MeshStandardMaterial({ color: 0x5b7a2e, roughness: 0.6 }),
  gold: new THREE.MeshPhysicalMaterial({ color: 0xe6b84f, metalness: 1, roughness: 0.18, clearcoat: 1 }),
  macaronFilling: new THREE.MeshStandardMaterial({ color: 0xfff6ea, roughness: 0.5 }),
  porcelain: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, clearcoat: 1 }),
  sprinkle: new THREE.MeshStandardMaterial({ roughness: 0.4 }),
};

export const macaronMaterial = (color: number | string) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.6, sheen: 0.8, sheenColor: sheen(0xffffff) });

export const SPRINKLE_COLORS = ['#ffffff', '#f6d36b', '#9cd6c4', '#f9a8c2', '#ffb17a'].map((c) => new THREE.Color(c));
