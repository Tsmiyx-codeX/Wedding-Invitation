
export interface AudioState {
  isPlaying: boolean;
  hasCustomTrack: boolean;
  trackName: string;
}

const DEFAULT_TRACK = `${import.meta.env.BASE_URL}assets/aistudio/audio/wedding.mp3`;

class NasheedAudio {
  private audio: HTMLAudioElement;
  private listeners = new Set<(state: AudioState) => void>();
  private customObjectUrl: string | null = null;

  private state: AudioState = {
    isPlaying: false,
    hasCustomTrack: false,
    trackName: 'Wedding Music',
  };

  constructor() {
    this.audio = new Audio(DEFAULT_TRACK);
    this.audio.loop = true;
    this.audio.volume = 0.8;
    this.audio.preload = 'auto';

    this.audio.addEventListener('play', () => {
      this.updateState({ isPlaying: true });
    });

    this.audio.addEventListener('pause', () => {
      this.updateState({ isPlaying: false });
    });

    this.audio.addEventListener('ended', () => {
      this.updateState({ isPlaying: false });
    });

    this.audio.addEventListener('error', () => {
      console.error('Wedding music could not be loaded:', this.audio.error);
      this.updateState({ isPlaying: false });
    });
  }

  private updateState(changes: Partial<AudioState>) {
    this.state = { ...this.state, ...changes };

    this.listeners.forEach((listener) => {
      listener(this.state);
    });
  }

  getState(): AudioState {
    return this.state;
  }

  subscribe(listener: (state: AudioState) => void) {
    this.listeners.add(listener);
    listener(this.state);

    return () => {
      this.listeners.delete(listener);
    };
  }

  async play(): Promise<void> {
    try {
      await this.audio.play();
      this.updateState({ isPlaying: true });
      console.log('Wedding music is playing!');
    } catch (error) {
      this.updateState({ isPlaying: false });
      console.error('Could not play wedding music:', error);
    }
  }

  pause(): void {
    this.audio.pause();
  }

  async toggle(): Promise<void> {
    if (this.audio.paused) {
      await this.play();
    } else {
      this.pause();
    }
  }

  loadCustomFile(file: File): void {
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
    }

    this.audio.pause();

    this.customObjectUrl = URL.createObjectURL(file);
    this.audio.src = this.customObjectUrl;
    this.audio.load();

    this.updateState({
      isPlaying: false,
      hasCustomTrack: true,
      trackName: file.name,
    });
  }

  clearCustomTrack(): void {
    this.audio.pause();

    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }

    this.audio.src = DEFAULT_TRACK;
    this.audio.load();

    this.updateState({
      isPlaying: false,
      hasCustomTrack: false,
      trackName: 'Wedding Music',
    });
  }
}

export const nasheedAudio = new NasheedAudio();
