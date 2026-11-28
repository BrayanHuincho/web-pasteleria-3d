import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createCake } from './cake';
import { createFallingSprinkles, createFloatingMacarons, type Pointer } from './decorations';
import { isMobileViewport } from '../lib/dom';


export interface CakePose {
  x: number;
  y: number;
  scale: number;
  tilt: number;
  turn: number;

  explode: number;

  macarons: number;

  intro: number;
}

const setupRenderer = (canvas: HTMLCanvasElement) => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  return renderer;
};

const addLights = (scene: THREE.Scene) => {
  scene.add(new THREE.HemisphereLight(0xfff4e6, 0xe8c9b0, 0.7));
  const key = new THREE.DirectionalLight(0xfff0dd, 2.4);
  key.position.set(4, 8, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  const rim = new THREE.DirectionalLight(0xffd2dc, 1.2);
  rim.position.set(-6, 3, -4);
  scene.add(key, rim);
};

export const createStage = (canvas: HTMLCanvasElement) => {
  const mobile = isMobileViewport();
  const renderer = setupRenderer(canvas);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 2.6, 13);
  camera.lookAt(0, 0.6, 0);
  addLights(scene);

  const cake = createCake();
  scene.add(cake.group);
  const updateMacarons = createFloatingMacarons(scene);
  const updateSprinkles = createFallingSprinkles(scene, mobile ? 80 : 160);

  const pose: CakePose = {
    x: mobile ? 0 : 2.6, y: mobile ? 2.1 : -0.3, scale: mobile ? 0.52 : 1,
    tilt: 0.28, turn: 0, explode: 0, macarons: 1, intro: 0,
  };

  const pointer: Pointer = { x: 0, y: 0 };
  const pointerTarget: Pointer = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    pointerTarget.x = e.clientX / innerWidth - 0.5;
    pointerTarget.y = e.clientY / innerHeight - 0.5;
  });
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  const timer = new THREE.Timer();
  const frame = () => {
    timer.update();
    const time = timer.getElapsed();
    const delta = Math.min(timer.getDelta(), 0.05);
    pointer.x += (pointerTarget.x - pointer.x) * 0.05;
    pointer.y += (pointerTarget.y - pointer.y) * 0.05;

    const { group, layers } = cake;
    group.position.set(pose.x, pose.y - (1 - pose.intro) * 6, 0);
    group.rotation.set(pose.tilt + pointer.y * 0.15, pose.turn + time * 0.12 + pointer.x * 0.4, 0);
    group.scale.setScalar(pose.scale * (0.6 + pose.intro * 0.4));
    layers.forEach((layer, i) => {
      const isTop = i === layers.length - 1;
      layer.object.position.y = layer.restY + pose.explode * (i * 0.62 + (isTop ? 0.5 : 0));
    });

    updateMacarons(time, delta, pointer, pose.macarons * pose.intro);
    updateSprinkles(delta, pose.intro);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  };
  frame();

  return { pose, mobile };
};

export type Stage = ReturnType<typeof createStage>;
