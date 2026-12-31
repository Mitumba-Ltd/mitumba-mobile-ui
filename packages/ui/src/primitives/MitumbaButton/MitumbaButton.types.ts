import type { ReactNode } from 'react'
import type { PressableProps, StyleProp, TextStyle } from 'react-native'

export type MitumbaButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type MitumbaButtonSize = 'small' | 'medium' | 'large'

/** What a leading icon receives, so the glyph matches the label it sits beside. */
export interface MitumbaButtonIconProps {
  /** The foreground colour of the button's variant. */
  color: string
  /** The glyph size for the button's size: small 16, medium 18, large 20. */
  size: number
}

type ControlledPressableProps =
  | 'accessibilityRole'
  | 'accessibilityState'
  | 'aria-busy'
  | 'aria-disabled'
  | 'aria-label'
  | 'children'
  | 'disabled'
  | 'role'

export interface MitumbaButtonProps extends Omit<PressableProps, ControlledPressableProps> {
  /** Visible action label and default accessible name. */
  children: string
  /** Semantic visual treatment. */
  variant?: MitumbaButtonVariant
  /** Touch-target and padding scale. */
  size?: MitumbaButtonSize
  /** Prevents interaction and replaces the visible label with progress feedback. */
  loading?: boolean
  /** Prevents interaction. */
  disabled?: boolean
  /** Stretches the button to the width of its parent. */
  fullWidth?: boolean
  /**
   * Style for the label text, so a host can apply its own font family. It composes after the
   * button's own label styles, and the hidden label of the loading state still wins, so the
   * button's own tone and visibility cannot be broken by it.
   */
  labelStyle?: StyleProp<TextStyle>
  /**
   * Renders a decorative glyph before the label. The host supplies the glyph from its own icon
   * set; it is hidden from assistive technology, so the label stays the accessible name.
   */
  icon?: (props: MitumbaButtonIconProps) => ReactNode
}
