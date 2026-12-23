import { useSyncExternalStore } from 'react'

// Small shared store: sound switch and the saved high score.
const listeners = new Set<() => void>()
const read = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* storage blocked */ } }

let state = { sound: read('kales:sound') === '1', best: Number(read('kales:best')) || 0 }
const set = (next: Partial<typeof state>) => { state = { ...state, ...next }; listeners.forEach(l => l()) }

export const useArcade = () =>
  useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => state)

export const toggleSound = () => {
  const sound = !state.sound
  set({ sound })
  write('kales:sound', sound ? '1' : '0')
  beep(880)
}
export const saveBest = (score: number) => {
  if (score <= state.best) return
  set({ best: score })
  write('kales:best', String(score))
}

let ctx: AudioContext | undefined
/** Short square wave blip. Silent unless the visitor turns sound on. */
export function beep(freq = 440, ms = 60) {
  if (!state.sound) return
  ctx ??= new AudioContext()
  const o = ctx.createOscillator(), g = ctx.createGain()
  o.type = 'square'
  o.frequency.value = freq
  g.gain.setValueAtTime(0.04, ctx.currentTime)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000)
  o.connect(g).connect(ctx.destination)
  o.start()
  o.stop(ctx.currentTime + ms / 1000)
}

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
