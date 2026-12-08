import type { DimensionValue, ViewProps } from 'react-native'

/** The placeholder's shape: a line of text, an avatar or icon, or a bounded block such as an image. */
export type SkeletonShape = 'text' | 'circle' | 'rect'

/** Which background the placeholder sits on, matching `Surface` tones `default` and `subtle`. */
export type SkeletonTone = 'default' | 'subtle'

type ControlledViewProps =
  | 'accessible'
  | 'accessibilityElementsHidden'
  | 'accessibilityLabel'
  | 'accessibilityRole'
  | 'aria-hidden'
  | 'aria-label'
  | 'children'
  | 'importantForAccessibility'
  | 'role'

export interface SkeletonProps extends Omit<ViewProps, ControlledViewProps> {
  /** Defaults to `text`. */
  shape?: SkeletonShape
  /** Width of `text` and `rect`. Defaults to the full width. Ignored by `circle`. */
  width?: DimensionValue
  /** Height of `text` (default 14) and `rect` (default 96). Ignored by `circle`. */
  height?: number
  /** Diameter of `circle`. Defaults to 40. */
  size?: number
  /** Defaults to `default`. */
  tone?: SkeletonTone
  /**
   * Pulses gently while true (the default). Reduced motion always shows the static placeholder,
   * whatever this says.
   */
  animated?: boolean
}
