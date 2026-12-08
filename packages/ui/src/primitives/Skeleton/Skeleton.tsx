import { Animated, StyleSheet, type ViewStyle } from 'react-native'

import { useReducedMotion } from '../../foundations'
import { createSharedLoop, useSharedLoop } from '../../internal/sharedLoop'
import { mobileTheme } from '../../theme'
import type { SkeletonProps, SkeletonTone } from './Skeleton.types'

/** Every pulsing skeleton shares this one natively driven loop. */
const pulse = createSharedLoop(1200)
const pulseOpacity = pulse.value.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0.45, 1] })

const toneStyles = StyleSheet.create<Record<SkeletonTone, ViewStyle>>({
  default: { backgroundColor: mobileTheme.colors.divider },
  subtle: { backgroundColor: mobileTheme.colors.border },
})

const TEXT_HEIGHT = 14
const RECT_HEIGHT = 96
const CIRCLE_SIZE = 40

/**
 * A decorative placeholder that holds the layout of content that is still loading.
 *
 * It is hidden from assistive technology and never focusable: the region that contains it owns
 * the busy or status announcement (for example `accessibilityState={{ busy: true }}` on the
 * list). The pulse is one shared native animation for all skeletons on screen, and it stops when
 * reduced motion is on, including when that changes while the skeleton is shown.
 *
 * Lists: a few placeholder rows fill the first screen; there is no need to render one per
 * expected item. On low-end Android, prefer `animated={false}` for long or nested placeholder
 * trees, since every pulsing view is still composited each frame.
 *
 * Consumer `style` comes first: it can position the placeholder (margins, alignment, flex), but
 * its size comes from `width`, `height` and `size`, and its colour and shape from `tone` and
 * `shape`. The fills are deliberately faint (about 1.2:1 on `default`, 1.3:1 on `subtle`):
 * decorative, so they suggest layout without reading as content.
 */
export function Skeleton({
  shape = 'text',
  width = '100%',
  height,
  size = CIRCLE_SIZE,
  tone = 'default',
  animated = true,
  style,
  ...viewProps
}: SkeletonProps) {
  const reduceMotion = useReducedMotion()
  const moving = animated && !reduceMotion
  useSharedLoop(pulse, moving)

  const dimensions: ViewStyle =
    shape === 'circle'
      ? { width: size, height: size, borderRadius: size / 2 }
      : shape === 'rect'
        ? { width, height: height ?? RECT_HEIGHT, borderRadius: mobileTheme.radius.lg }
        : { width, height: height ?? TEXT_HEIGHT, borderRadius: mobileTheme.radius.sm }

  return (
    <Animated.View
      {...viewProps}
      accessible={false}
      accessibilityElementsHidden
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      style={[style, toneStyles[tone], dimensions, moving && { opacity: pulseOpacity }]}
    />
  )
}
