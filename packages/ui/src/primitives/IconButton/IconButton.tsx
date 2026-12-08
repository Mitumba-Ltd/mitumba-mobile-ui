import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from 'react-native'

import { mobileTheme } from '../../theme'
import type { IconButtonProps, IconButtonSize, IconButtonVariant } from './IconButton.types'

const actionColors = mobileTheme.semanticColors.actions

const variantStyles = StyleSheet.create<Record<IconButtonVariant, ViewStyle>>({
  primary: {
    backgroundColor: actionColors.primary.background,
    borderColor: actionColors.primary.border,
  },
  secondary: {
    backgroundColor: actionColors.secondary.background,
    borderColor: actionColors.secondary.border,
  },
  ghost: { backgroundColor: actionColors.ghost.background, borderColor: actionColors.ghost.border },
  danger: {
    backgroundColor: actionColors.danger.background,
    borderColor: actionColors.danger.border,
  },
})

const foregrounds: Record<IconButtonVariant, string> = {
  primary: actionColors.primary.foreground,
  secondary: actionColors.secondary.foreground,
  ghost: actionColors.ghost.foreground,
  danger: actionColors.danger.foreground,
}

// The same targets as MitumbaButton at each size; the smallest is the platform minimum.
const sizeStyles = StyleSheet.create<Record<IconButtonSize, ViewStyle>>({
  small: {
    height: mobileTheme.interaction.minimumTouchTarget,
    width: mobileTheme.interaction.minimumTouchTarget,
  },
  medium: { height: 48, width: 48 },
  large: { height: 56, width: 56 },
})

const glyphSizes: Record<IconButtonSize, number> = { small: 20, medium: 22, large: 24 }

const resolveConsumerStyle = (
  style: IconButtonProps['style'],
  state: PressableStateCallbackType,
): StyleProp<ViewStyle> => (typeof style === 'function' ? style(state) : style)

/**
 * An icon-only action with a guaranteed touch target and one clear announcement.
 *
 * The accessible name is required and is the only thing announced: the glyph is decorative and
 * hidden from assistive technology. Loading uses the platform's native activity indicator, keeps
 * the button's size, and announces busy. Toggle state is not part of this control; a pressed or
 * selected state belongs to a dedicated toggle.
 *
 * Consumer `style` comes first, so it can add layout (margins, alignment) but cannot shrink the
 * target, change the shape, or override the variant colours.
 */
export function IconButton({
  accessibilityLabel,
  icon,
  variant = 'ghost',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  ...pressableProps
}: IconButtonProps) {
  const isDisabled = disabled || loading
  const color = foregrounds[variant]

  return (
    <Pressable
      {...pressableProps}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: isDisabled }}
      disabled={isDisabled}
      style={(state) => [
        resolveConsumerStyle(style, state),
        styles.base,
        variantStyles[variant],
        state.pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        sizeStyles[size],
      ]}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={[styles.glyph, loading && styles.hidden]}
      >
        {icon({ color, size: glyphSizes[size] })}
      </View>
      {loading ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          pointerEvents="none"
          style={styles.overlay}
        >
          <ActivityIndicator color={color} />
        </View>
      ) : null}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    borderRadius: mobileTheme.radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    justifyContent: 'center',
  },
  glyph: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: mobileTheme.interaction.pressedOpacity,
  },
  disabled: {
    opacity: mobileTheme.interaction.disabledOpacity,
  },
  hidden: {
    opacity: 0,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
