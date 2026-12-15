export type ParticleEvent =
  | { type: 'burst'; x: number; y: number; count?: number }
  | { type: 'fountain'; x: number; y: number; count?: number };

type Listener = (event: ParticleEvent) => void;

const listeners = new Set<Listener>();

export function subscribeParticles(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitHeartBurst(x: number, y: number, count = 16): void {
  listeners.forEach((fn) => fn({ type: 'burst', x, y, count }));
}

export function emitGiftFountain(x: number, y: number, count = 200): void {
  listeners.forEach((fn) => fn({ type: 'fountain', x, y, count }));
}
