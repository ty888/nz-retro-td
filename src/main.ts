import './styles/main.css';
import { GameEngine } from './GameEngine';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const uiRoot = document.getElementById('ui-root') as HTMLElement;

const engine = new GameEngine(canvas, uiRoot);

window.addEventListener('beforeunload', () => {
  engine.dispose();
});
