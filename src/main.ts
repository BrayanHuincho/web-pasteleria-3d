import { initAnchors } from './motion/scroll';
import { choreographCake, playIntro, revealOnScroll } from './motion/choreography';
import { createStage } from './scene/stage';
import { initCartDrawer } from './features/cart/drawer';
import { initCheckout } from './features/cart/checkout';
import { initDeliveryPicker } from './features/cart/delivery-picker';
import { initCatalog } from './features/shop/catalog';
import { initCakeBuilder } from './features/cake-builder';
import { initNavigation, initToast } from './features/navigation';

const stage = createStage(document.getElementById('scene') as HTMLCanvasElement);

initAnchors();
initNavigation();
initToast();

const drawer = initCartDrawer();
initCheckout();
initDeliveryPicker();
initCatalog();
initCakeBuilder(drawer);

playIntro(stage);
choreographCake(stage);
revealOnScroll();
