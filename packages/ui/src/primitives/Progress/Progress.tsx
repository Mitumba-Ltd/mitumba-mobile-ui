import { useMemo, useState, type ReactNode } from 'react'
import {
  Animated,
  Easing,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type ViewStyle,
} from 'react-native'

import { useReducedMotion } from '../../foundations'
import { createSharedLoop, useSharedLoop } from '../../internal/sharedLoop'
import { mobileTheme } from '../../theme'
import type { ProgressProps, ProgressSize, ProgressTone } from './Progress.types'

/** Every moving indeterminate bar shares this one natively driven sweep. */
const sweep = createSharedLoop(1400, Easing.linear)

/** The moving segment's share of the track while completion is unknown. */
const SEGMENT = 0.35

const toneColors: Record<ProgressTone, string> = {
  brand: mobileTheme.colors.greenDark,
  warning: mobileTheme.colors.earthDark,
  danger: mobileTheme.colors.errorDark,
}

const sizeStyles = StyleSheet.create<Record<ProgressSize, ViewStyle>>({
  small: { height: 4 },
  medium: { height: 8 },
})

const finite = (value: number | undefined): value is number =>
  typeof value === 'number' && Number.isFinite(value)

/** The range actually used: the given one when `max` is above `min`, otherwise 0 to 100. */
function progressRange(min: number, max: number): { min: number; max: number } {
  return finite(min) && finite(max) && max > min ? { min, max } : { min: 0, max: 100 }
}

/** The clamped value within the range; a missing or non-finite value counts as `min`. */
function progressValue(value: number, range: { min: number; max: number }): number {
  return finite(value) ? Math.min(range.max, Math.max(range.min, value)) : range.min
}

/**
 * A linear progress bar, presentational only: it never starts, advances or times the work.
 *
 * With a `value` it is determinate and exposes the progressbar role with its minimum, maximum and
 * current value; changes jump to the new length, without animation. Without one it is
 * indeterminate: it announces busy and, unless reduced motion is on, a segment sweeps across the
 * track. All moving bars share one native animation; under reduced motion the track shows a
 * steady half-strength fill instead, so the bar still reads as working and never as complete.
 *
 * The bar announces only when focused; it doesn't repeat itself as the value changes. Give it a
 * name with `accessibilityLabel` (for example "Uploading photos"), and announce milestones from
 * the parent if they matter.
 */
export function Progress({
  value,
  min = 0,
  max = 100,
  tone = 'brand',
  size = 'small',
  style,
  onLayout,
  ...viewProps
}: ProgressProps) {
  const reduceMotion = useReducedMotion()
  const indeterminate = value === undefined
  const moving = indeterminate && !reduceMotion
  useSharedLoop(sweep, moving)
  const [trackWidth, setTrackWidth] = useState(0)

  const range = progressRange(min, max)
  const now = indeterminate ? range.min : progressValue(value, range)
  const fraction = (now - range.min) / (range.max - range.min)
  const color = toneColors[tone]

  const measure = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width)
    onLayout?.(event)
  }

  const segment = trackWidth * SEGMENT
  const translateX = useMemo(
    () => sweep.value.interpolate({ inputRange: [0, 1], outputRange: [-segment, trackWidth] }),
    [segment, trackWidth],
  )

  let fill: ReactNode
  if (!indeterminate) {
    fill = <View style={[styles.fill, { backgroundColor: color, width: `${fraction * 100}%` }]} />
  } else if (!moving) {
    fill = <View style={[styles.fill, styles.steady, { backgroundColor: color }]} />
  } else if (trackWidth > 0) {
    fill = (
      <Animated.View
        style={[
          styles.fill,
          { backgroundColor: color, width: segment, transform: [{ translateX }] },
        ]}
      />
    )
  } else {
    fill = null
  }

  return (
    <View
      {...viewProps}
      accessible
      accessibilityRole="progressbar"
      accessibilityState={{ busy: indeterminate }}
      accessibilityValue={indeterminate ? undefined : { min: range.min, max: range.max, now }}
      onLayout={measure}
      style={[styles.layout, style, styles.track, sizeStyles[size]]}
    >
      {fill}
    </View>
  )
}

const styles = StyleSheet.create({
  // Full width unless the consumer's style sizes it; colour, shape and height stay the bar's own.
  layout: {
    width: '100%',
  },
  track: {
    backgroundColor: mobileTheme.colors.divider,
    borderRadius: mobileTheme.radius.full,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: mobileTheme.radius.full,
    height: '100%',
  },
  steady: {
    opacity: 0.5,
    width: '100%',
  },
})
