import { ZScene, ZSceneStack, ZTimeline } from 'zimporter-html';

export class Game {
  private scene: ZScene | null = null;

  constructor(container: HTMLElement) {
    const loadPath = (window as any).loadPath || './assets/robot/';
    console.log('Game constructor', loadPath);

    this.scene = new ZScene('testScene');
    this.scene.load(loadPath, () => {
      if (!this.scene) {
        return;
      }

      ZSceneStack.push(this.scene);
      this.scene.loadStage(container);

      const sceneStage = this.scene.sceneStage;
      for (const child of sceneStage.children) {
        if (child instanceof ZTimeline) {
          child.play();
        }
      }

      this.scene.resize(window.innerWidth, window.innerHeight);
    });
  }

  resize(width: number, height: number) {
    this.scene?.resize(width, height);
  }
}
