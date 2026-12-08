import type { ViewProps } from 'react-native'

/** Semantic colour of the fill. */
export type ProgressTone = 'brand' | 'warning' | 'danger'

/** Bar thickness: small 4, medium 8 points. */
export type ProgressSize = 'small' | 'medium'

type ControlledViewProps =
  | 'accessibilityRole'
  | 'accessibilityState'
  | 'accessibilityValue'
  | 'aria-busy'
  | 'aria-valuemax'
  | 'aria-valuemin'
  | 'aria-valuenow'
  | 'aria-valuetext'
  | 'children'
  | 'role'

export interface ProgressProps extends Omit<ViewProps, ControlledViewProps> {
  /**
   * How far the work has got, between `min` and `max`. Leave it out when completion is unknown:
   * the bar is then indeterminate and announces busy. Values outside the range are clamped; a
   * value that isn't a finite number shows as `min`, never as done.
   */
  value?: number
  /** Defaults to 0. */
  min?: number
  /** Defaults to 100. A range where `max` is not above `min` falls back to 0 to 100. */
  max?: number
  /** Defaults to `brand`. Colour adds emphasis only; the fill's length carries the meaning. */
  tone?: ProgressTone
  /** Defaults to `small`. */
  size?: ProgressSize
}
