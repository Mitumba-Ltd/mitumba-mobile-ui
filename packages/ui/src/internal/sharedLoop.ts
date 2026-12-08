import { useEffect } from 'react'
import { Animated, Easing } from 'react-native'

/**
 * One looping, natively driven animation value shared by every component that shows it, so ten
 * skeletons in a list cost one animation, not ten. It runs only while at least one subscriber is
 * mounted and rests at 0 otherwise. Not public API.
 */
export interface SharedLoop {
  /** Goes from 0 to 1 once per cycle. Interpolate it; never read it in render. */
  readonly value: Animated.Value
  /** Start showing the loop. Returns the release; calling it twice is harmless. */
  acquire(): () => void
}

export function createSharedLoop(
  durationMs: number,
  easing: (value: number) => number = Easing.inOut(Easing.ease),
): SharedLoop {
  const value = new Animated.Value(0)
  let subscribers = 0
  let running: Animated.CompositeAnimation | null = null

  return {
    value,
    acquire() {
      subscribers += 1
      if (subscribers === 1) {
        running = Animated.loop(
          Animated.timing(value, {
            toValue: 1,
            duration: durationMs,
            easing,
            useNativeDriver: true,
            // An endless loop must not hold an interaction handle, or runAfterInteractions would wait for it.
            isInteraction: false,
          }),
        )
        running.start()
      }
      let released = false
      return () => {
        if (released) return
        released = true
        subscribers -= 1
        if (subscribers === 0) {
          running?.stop()
          running = null
          value.setValue(0)
        }
      }
    },
  }
}

/** Subscribe to a shared loop while `active`, releasing it on change or unmount. */
export function useSharedLoop(loop: SharedLoop, active: boolean): void {
  useEffect(() => (active ? loop.acquire() : undefined), [loop, active])
}
