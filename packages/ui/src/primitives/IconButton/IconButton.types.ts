import type { ReactNode } from 'react'
import type { PressableProps } from 'react-native'

/** Semantic visual treatment, shared with `MitumbaButton`. */
export type IconButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

/** Touch-target scale: small 44, medium 48, large 56 points square. */
export type IconButtonSize = 'small' | 'medium' | 'large'

/** What the glyph receives, so it matches the button's variant and size. */
export interface IconButtonIconProps {
  /** The foreground colour of the button's variant. */
  color: string
  /** The glyph size for the button's size: small 20, medium 22, large 24. */
  size: number
}

type ControlledPressableProps =
  | 'accessibilityLabel'
  | 'accessibilityRole'
  | 'accessibilityState'
  | 'aria-busy'
  | 'aria-disabled'
  | 'aria-label'
  | 'aria-labelledby'
  | 'children'
  | 'disabled'
  | 'role'

export interface IconButtonProps extends Omit<PressableProps, ControlledPressableProps> {
  /**
   * The action's accessible name, e.g. "Search" or "Close". Required: an icon alone names nothing.
   * It is the only thing a screen reader announces, so write what the action does, not what the
   * glyph looks like.
   */
  accessibilityLabel: string
  /**
   * Renders the glyph from the host's own icon set. It is decorative and hidden from assistive
   * technology. The button keeps its full target size even if this renders nothing.
   */
  icon: (props: IconButtonIconProps) => ReactNode
  /** Semantic visual treatment. Defaults to `ghost`, the usual header and toolbar action. */
  variant?: IconButtonVariant
  /** Touch-target scale. */
  size?: IconButtonSize
  /** Prevents interaction. Use it, not a hidden throttle, to stop repeated presses while work runs. */
  disabled?: boolean
  /** Prevents interaction, announces busy, and replaces the glyph with a native activity indicator. */
  loading?: boolean
}
