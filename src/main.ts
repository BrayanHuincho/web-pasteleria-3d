import { initAnchors } from './motion/scroll';
import { choreographCake, playIntro, revealOnScroll } from './motion/choreography';
import { createStageState } from './scene/pose';
import { initCartDrawer } from './features/cart/drawer';
import { initCheckout } from './features/cart/checkout';
import { initDeliveryPicker } from './features/cart/delivery-picker';
import { initCatalog } from './features/shop/catalog';
import { initCakeBuilder } from './features/cake-builder';
import { initNavigation, initToast } from './features/navigation';

const stage = createStageState();
let syncStage = () => {};

const whenIdle = (task: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(task, { timeout: 600 }) : setTimeout(task, 1);

whenIdle(() =>
  import('./scene/stage').then(({ createStage }) => {
    syncStage = createStage(document.getElementById('scene') as HTMLCanvasElement, stage);
  }),
);

initAnchors();
initNavigation();
initToast();

const drawer = initCartDrawer();
initCheckout();
initDeliveryPicker();
initCatalog();
initCakeBuilder(drawer);

playIntro(stage);
choreographCake(stage, (onScreen) => {
  stage.onScreen = onScreen;
  syncStage();
});
revealOnScroll();
