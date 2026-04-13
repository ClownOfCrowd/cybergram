export interface ScrollFrame {
  cameraY: number;
  viewportHeight: number;
  worldHeight: number;
}

interface ScrollManagerOptions {
  getWorldHeight: () => number;
  onFrame: (frame: ScrollFrame) => void;
}

export class ScrollManager {
  private rafId = 0;
  private isMounted = false;

  constructor(private options: ScrollManagerOptions) {}

  mount() {
    if (this.isMounted || typeof window === "undefined") {
      return;
    }

    this.isMounted = true;
    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onResize, { passive: true });
    this.queueFrame();
  }

  unmount() {
    if (!this.isMounted || typeof window === "undefined") {
      return;
    }

    this.isMounted = false;
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onResize);

    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  refresh() {
    this.queueFrame();
  }

  private onScroll = () => {
    this.queueFrame();
  };

  private onResize = () => {
    this.queueFrame();
  };

  private queueFrame() {
    if (this.rafId || typeof window === "undefined") {
      return;
    }

    this.rafId = window.requestAnimationFrame(() => {
      this.rafId = 0;

      const viewportHeight = Math.max(window.innerHeight, 1);
      const worldHeight = Math.max(this.options.getWorldHeight(), viewportHeight);
      const maxCameraY = Math.max(worldHeight - viewportHeight, 0);
      const cameraY = Math.max(0, Math.min(window.scrollY, maxCameraY));

      this.options.onFrame({
        cameraY,
        viewportHeight,
        worldHeight,
      });
    });
  }
}
