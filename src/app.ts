import { Game } from "./Game";
import { ZUpdatables } from 'zimporter-html';

function createAppContainer(): HTMLElement {
  const appContainer = document.createElement('div');
  appContainer.id = 'app';
  Object.assign(appContainer.style, {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    zIndex: '0',
  });

  document.body.style.margin = '0';
  document.body.style.padding = '0';
  document.body.style.overflow = 'hidden';
  document.body.style.backgroundColor = '#000';
  document.body.appendChild(appContainer);
  return appContainer;
}

const appContainer = createAppContainer();
const params = new URLSearchParams(window.location.search);
const path = params.get('path') || './assets/robot/';
(window as any).loadPath = path;
console.log('Load path set to:', path);

ZUpdatables.init(24);
const game = new Game(appContainer);

window.addEventListener('resize', () => {
  game.resize(window.innerWidth, window.innerHeight);
});

