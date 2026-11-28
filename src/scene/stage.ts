import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createCake } from './cake';
import { createFallingSprinkles, createFloatingMacarons, type Pointer } from './decorations';
import type { Stage } from './pose';


const setupRenderer = (canvas: HTMLCanvasElement, mobile: boolean) => {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile && devicePixelRatio < 1.5, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.5));
  renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  return renderer;
};

const addLights = (scene: THREE.Scene, mobile: boolean) => {
  scene.add(new THREE.HemisphereLight(0xfff4e6, 0xe8c9b0, 0.7));
  const key = new THREE.DirectionalLight(0xfff0dd, 2.4);
  key.position.set(4, 8, 5);
  key.castShadow = !mobile;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  const rim = new THREE.DirectionalLight(0xffd2dc, 1.2);
  rim.position.set(-6, 3, -4);
  scene.add(key, rim);
};

export const createStage = (canvas: HTMLCanvasElement, state: Stage) => {
  const { pose, mobile } = state;
  const renderer = setupRenderer(canvas, mobile);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 2.6, 13);
  camera.lookAt(0, 0.6, 0);
  addLights(scene, mobile);

  const cake = createCake();
  scene.add(cake.group);
  const updateMacarons = createFloatingMacarons(scene);
  const updateSprinkles = createFallingSprinkles(scene, mobile ? 50 : 120);

  const pointer: Pointer = { x: 0, y: 0 };
  const pointerTarget: Pointer = { x: 0, y: 0 };
  addEventListener('pointermove', (e) => {
    pointerTarget.x = e.clientX / innerWidth - 0.5;
    pointerTarget.y = e.clientY / innerHeight - 0.5;
  }, { passive: true });

  let lastWidth = innerWidth;
  let resizeQueued = false;
  addEventListener('resize', () => {
    if (resizeQueued) return;
    resizeQueued = true;
    requestAnimationFrame(() => {
      resizeQueued = false;
      if (mobile && innerWidth === lastWidth) return;
      lastWidth = innerWidth;
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight);
    });
  }, { passive: true });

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
  };

  let running = false;
  const sync = () => {
    const shouldRun = state.onScreen && !document.hidden;
    if (shouldRun === running) return;
    running = shouldRun;
    if (running) timer.reset();
    renderer.setAnimationLoop(running ? frame : null);
  };
  document.addEventListener('visibilitychange', sync);
  sync();
  return sync;
};
