import { useState, type ReactNode } from 'react'
import { Platform, ScrollView, StyleSheet, View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'

import {
  IconButton,
  MitumbaButton,
  MitumbaText,
  Progress,
  ReducedMotionProvider,
  Skeleton,
  Surface,
  elevation,
  mobileTheme,
  useReducedMotion,
  type ElevationLevel,
} from '@mitumba/mobile-ui'

// Stands in for a family the host registers with expo-font.
const hostLabelStyle = { fontFamily: Platform.select({ ios: 'Georgia', default: 'serif' }) }

const elevationDescriptions: Record<ElevationLevel, string> = {
  flat: 'In-page content with no separation shadow.',
  raised: 'Cards and tiles above the page background.',
  overlay: 'Sheets and menus covering content.',
}

interface ShowcaseSectionProps {
  title: string
  children: ReactNode
}

interface ReducedMotionStatusProps {
  description: string
  label: string
}

function ShowcaseSection({ title, children }: ShowcaseSectionProps) {
  return (
    <View style={styles.section}>
      <MitumbaText accessibilityRole="header" variant="title" weight="bold">
        {title}
      </MitumbaText>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  )
}

// A host-drawn glyph: the package ships no icon set, so the showcase draws a plus from two bars.
function PlusGlyph({ color, size }: { color: string; size: number }) {
  const bar = Math.max(2, Math.round(size / 8))
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: size, height: bar, backgroundColor: color }} />
      <View style={{ position: 'absolute', width: bar, height: size, backgroundColor: color }} />
    </View>
  )
}

function ReducedMotionStatus({ description, label }: ReducedMotionStatusProps) {
  const reduceMotion = useReducedMotion()

  return (
    <Surface bordered style={styles.policyCard}>
      <MitumbaText weight="semibold">{label}</MitumbaText>
      <MitumbaText
        accessibilityLiveRegion="polite"
        tone={reduceMotion ? 'warning' : 'success'}
        weight="bold"
      >
        {reduceMotion ? 'Reduced motion' : 'Motion enabled'}
      </MitumbaText>
      <MitumbaText tone="secondary" variant="caption">
        {description}
      </MitumbaText>
    </Surface>
  )
}

export function App() {
  const [pressCount, setPressCount] = useState(0)

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.content}
          contentInsetAdjustmentBehavior="automatic"
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.hero}>
            <MitumbaText tone="brand" weight="bold">
              NATIVE DESIGN SYSTEM
            </MitumbaText>
            <MitumbaText accessibilityRole="header" variant="display" weight="extrabold">
              Mitumba Mobile UI
            </MitumbaText>
            <MitumbaText tone="secondary">
              A live Expo host for the public package, its interaction states, and its native
              accessibility contract.
            </MitumbaText>
          </View>

          <ShowcaseSection title="Typography">
            <MitumbaText variant="display" weight="extrabold">
              Display
            </MitumbaText>
            <MitumbaText variant="heading" weight="bold">
              Heading
            </MitumbaText>
            <MitumbaText variant="title" weight="semibold">
              Product title
            </MitumbaText>
            <MitumbaText>Comfortable body copy for marketplace information.</MitumbaText>
            <MitumbaText variant="caption" tone="secondary">
              SECONDARY METADATA
            </MitumbaText>
          </ShowcaseSection>

          <ShowcaseSection title="Actions">
            <MitumbaButton fullWidth onPress={() => setPressCount((count) => count + 1)}>
              Primary action
            </MitumbaButton>
            <MitumbaButton fullWidth variant="secondary" onPress={() => undefined}>
              Secondary action
            </MitumbaButton>
            <MitumbaButton fullWidth variant="ghost" onPress={() => undefined}>
              Ghost action
            </MitumbaButton>
            <MitumbaButton fullWidth variant="danger" onPress={() => undefined}>
              Destructive action
            </MitumbaButton>
            <MitumbaButton fullWidth disabled onPress={() => undefined}>
              Disabled action
            </MitumbaButton>
            <MitumbaButton
              accessibilityLabel="Saving look"
              fullWidth
              loading
              onPress={() => undefined}
            >
              Saving look
            </MitumbaButton>
            <MitumbaText tone="secondary">
              Primary action pressed {pressCount} {pressCount === 1 ? 'time' : 'times'}.
            </MitumbaText>
          </ShowcaseSection>

          <ShowcaseSection title="Button label with a host font family">
            <MitumbaButton fullWidth labelStyle={hostLabelStyle} onPress={() => undefined}>
              Label in the host face
            </MitumbaButton>
            <MitumbaButton
              fullWidth
              labelStyle={hostLabelStyle}
              loading
              variant="secondary"
              onPress={() => undefined}
            >
              Loading keeps the label hidden
            </MitumbaButton>
          </ShowcaseSection>

          <ShowcaseSection title="Actions with a leading icon">
            <MitumbaButton fullWidth icon={PlusGlyph} onPress={() => undefined}>
              Add a listing
            </MitumbaButton>
            <MitumbaButton fullWidth icon={PlusGlyph} variant="secondary" onPress={() => undefined}>
              Add a listing
            </MitumbaButton>
            <MitumbaButton fullWidth icon={PlusGlyph} variant="ghost" onPress={() => undefined}>
              Add a listing
            </MitumbaButton>
            <MitumbaButton
              fullWidth
              icon={PlusGlyph}
              size="small"
              variant="danger"
              onPress={() => undefined}
            >
              Remove
            </MitumbaButton>
            <MitumbaButton fullWidth icon={PlusGlyph} loading onPress={() => undefined}>
              Adding listing
            </MitumbaButton>
          </ShowcaseSection>

          <ShowcaseSection title="Loading placeholders">
            <MitumbaText tone="secondary">
              Placeholders are hidden from the screen reader; the list around them announces that it
              is loading.
            </MitumbaText>
            <ReducedMotionProvider value={false}>
              <MitumbaText tone="secondary">
                Motion on: the placeholders pulse together.
              </MitumbaText>
              <Surface
                accessibilityLabel="Loading listings"
                accessibilityState={{ busy: true }}
                accessible
                bordered
              >
                <View style={styles.skeletonRow}>
                  <Skeleton shape="circle" />
                  <View style={styles.skeletonLines}>
                    <Skeleton width="70%" />
                    <Skeleton width="40%" />
                  </View>
                </View>
                <Skeleton shape="rect" />
              </Surface>
            </ReducedMotionProvider>
            <Surface tone="subtle">
              <Skeleton animated={false} tone="subtle" width="60%" />
            </Surface>
            <ReducedMotionProvider value>
              <MitumbaText tone="secondary">
                Reduced motion: the same placeholders, without the pulse.
              </MitumbaText>
              <View style={styles.skeletonRow}>
                <Skeleton shape="circle" size={32} />
                <Skeleton width="50%" />
              </View>
            </ReducedMotionProvider>
            <View style={styles.skeletonRow}>
              <Skeleton animated={false} shape="rect" height={48} width={120} />
              <MitumbaText tone="secondary">Static by choice.</MitumbaText>
            </View>
          </ShowcaseSection>

          <ShowcaseSection title="Progress">
            <MitumbaText tone="secondary">
              Determinate bars expose their value to the screen reader; the parent names them.
            </MitumbaText>
            <Progress accessibilityLabel="Upload, not started" value={0} />
            <Progress accessibilityLabel="Upload, half done" value={50} />
            <Progress accessibilityLabel="Upload, done" value={100} />
            <Progress
              accessibilityLabel="Photos uploaded"
              max={8}
              min={0}
              size="medium"
              value={3}
            />
            <MitumbaText tone="secondary">
              Out-of-range values are clamped; a value that is not a number shows as empty.
            </MitumbaText>
            <Progress accessibilityLabel="Clamped to done" value={150} />
            <Progress accessibilityLabel="Not a number" value={Number.NaN} />
            <MitumbaText tone="secondary">
              Tones add emphasis; the length carries the meaning.
            </MitumbaText>
            <Progress accessibilityLabel="Budget used" tone="warning" value={80} />
            <Progress accessibilityLabel="Budget used up" tone="danger" value={100} />
            <ReducedMotionProvider value={false}>
              <MitumbaText tone="secondary">
                Unknown completion, motion on: a segment sweeps.
              </MitumbaText>
              <Progress accessibilityLabel="Loading listings" />
              <Progress accessibilityLabel="Loading listings" size="medium" />
            </ReducedMotionProvider>
            <ReducedMotionProvider value>
              <MitumbaText tone="secondary">
                Unknown completion, reduced motion: a steady half-strength fill.
              </MitumbaText>
              <Progress accessibilityLabel="Loading listings" />
            </ReducedMotionProvider>
          </ShowcaseSection>

          <ShowcaseSection title="Icon-only actions">
            <MitumbaText tone="secondary">
              Each target is at least 44 points square; the screen reader reads only the label.
              Pressed feedback is checked by pressing.
            </MitumbaText>
            <View style={styles.row}>
              <IconButton
                accessibilityLabel="Search, ghost"
                icon={PlusGlyph}
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Search, primary"
                icon={PlusGlyph}
                variant="primary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Search, secondary"
                icon={PlusGlyph}
                variant="secondary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Remove the listing"
                icon={PlusGlyph}
                variant="danger"
                onPress={() => undefined}
              />
            </View>
            <View style={styles.row}>
              <IconButton
                accessibilityLabel="Search, small"
                icon={PlusGlyph}
                size="small"
                variant="secondary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Search, medium"
                icon={PlusGlyph}
                size="medium"
                variant="secondary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Search, large"
                icon={PlusGlyph}
                size="large"
                variant="secondary"
                onPress={() => undefined}
              />
            </View>
            <MitumbaText tone="secondary">Disabled and loading, in each variant.</MitumbaText>
            <View style={styles.row}>
              <IconButton
                accessibilityLabel="Search, ghost, disabled"
                disabled
                icon={PlusGlyph}
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Search, primary, disabled"
                disabled
                icon={PlusGlyph}
                variant="primary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Search, secondary, disabled"
                disabled
                icon={PlusGlyph}
                variant="secondary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Remove the listing, disabled"
                disabled
                icon={PlusGlyph}
                variant="danger"
                onPress={() => undefined}
              />
            </View>
            <View style={styles.row}>
              <IconButton
                accessibilityLabel="Searching, ghost"
                icon={PlusGlyph}
                loading
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Searching, primary"
                icon={PlusGlyph}
                loading
                variant="primary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Searching, secondary"
                icon={PlusGlyph}
                loading
                variant="secondary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Removing the listing"
                icon={PlusGlyph}
                loading
                variant="danger"
                onPress={() => undefined}
              />
            </View>
            <MitumbaText tone="secondary">
              A glyph that renders nothing keeps the full 48 point target; the long label is only
              read aloud.
            </MitumbaText>
            <View style={styles.row}>
              <IconButton
                accessibilityLabel="No glyph"
                icon={() => null}
                variant="primary"
                onPress={() => undefined}
              />
              <IconButton
                accessibilityLabel="Ongeza tangazo jipya kwenye duka lako la nguo za mitumba"
                icon={PlusGlyph}
                variant="secondary"
                onPress={() => undefined}
              />
            </View>
          </ShowcaseSection>

          <ShowcaseSection title="Reduced motion">
            <MitumbaText tone="secondary">
              The live card follows the device. Deterministic cards exercise both public override
              states without a showcase-owned platform listener.
            </MitumbaText>
            <View style={styles.policyGrid}>
              <ReducedMotionStatus
                description="Updates when the operating-system accessibility preference changes."
                label="Live system policy"
              />
              <ReducedMotionProvider value>
                <ReducedMotionStatus
                  description="Static fallback state for reduced-motion component evidence."
                  label="Forced reduced"
                />
              </ReducedMotionProvider>
              <ReducedMotionProvider value={false}>
                <ReducedMotionStatus
                  description="Controlled preview only; never bypass a user preference in production."
                  label="Forced motion enabled"
                />
              </ReducedMotionProvider>
            </View>
          </ShowcaseSection>

          <ShowcaseSection title="Surface">
            <MitumbaText tone="secondary">
              Semantic tone, radius, spacing, border, and depth. Hierarchy holds without the shadow,
              and clipped content keeps its iOS shadow.
            </MitumbaText>

            <Surface>
              <MitumbaText weight="semibold">Default tone</MitumbaText>
              <MitumbaText tone="secondary" variant="caption">
                Surface colour, medium radius, comfortable padding.
              </MitumbaText>
            </Surface>

            <Surface>
              <MitumbaText weight="semibold">Subtle, recessed inside a surface</MitumbaText>
              <Surface bordered padding="compact" radius="small" tone="subtle">
                <MitumbaText tone="secondary" variant="caption">
                  Subtle only reads inside another surface, never on the page background.
                </MitumbaText>
              </Surface>
            </Surface>

            <Surface tone="strong" radius="large" padding="spacious">
              <MitumbaText tone="inverse" weight="semibold">
                Strong tone
              </MitumbaText>
              <MitumbaText tone="inverse" variant="caption">
                Paired with inverse text at 5.3:1. The only tone with a findable edge.
              </MitumbaText>
            </Surface>

            <Surface elevation="raised">
              <MitumbaText weight="semibold">Raised</MitumbaText>
              <MitumbaText tone="secondary" variant="caption">
                Card depth above the page background.
              </MitumbaText>
            </Surface>

            <Surface elevation="overlay" radius="large">
              <MitumbaText weight="semibold">Overlay</MitumbaText>
              <MitumbaText tone="secondary" variant="caption">
                Sheet and menu depth.
              </MitumbaText>
            </Surface>

            <Surface clip elevation="raised" padding="none" radius="large">
              <View style={styles.surfaceBleed}>
                <MitumbaText tone="inverse" variant="caption" weight="bold">
                  CLIPPED BLEED
                </MitumbaText>
              </View>
              <View style={styles.surfaceBleedBody}>
                <MitumbaText tone="secondary" variant="caption">
                  The inner view clips to the radius while the shadow stays on the outer view.
                </MitumbaText>
              </View>
            </Surface>

            <Surface bordered clip padding="none" radius="small">
              <View style={styles.surfaceBleed}>
                <MitumbaText tone="inverse" variant="caption" weight="bold">
                  BORDERED AND CLIPPED
                </MitumbaText>
              </View>
              <View style={styles.surfaceBleedBody}>
                <MitumbaText tone="secondary" variant="caption">
                  The bleed reaches the clipped corner and the border sits on the same inner view.
                </MitumbaText>
              </View>
            </Surface>

            <Surface tone="subtle" padding="compact">
              <MitumbaText weight="semibold">Nested surfaces</MitumbaText>
              <Surface bordered padding="compact" radius="small">
                <MitumbaText tone="secondary" variant="caption">
                  Separated by tone and border rather than stacked depth.
                </MitumbaText>
              </Surface>
            </Surface>

            <Surface
              accessibilityLabel="Accessibility grouping. A screen reader announces this surface as one element because the caller asked for it."
              accessible
              bordered
            >
              <MitumbaText weight="semibold">Accessibility grouping</MitumbaText>
              <MitumbaText tone="secondary" variant="caption">
                A screen reader announces this surface as one element because the caller asked for
                it. Surface adds no role of its own.
              </MitumbaText>
            </Surface>

            <Surface bordered clip elevation="raised" padding="none" style={styles.surfaceFixed}>
              <View style={styles.surfaceFill}>
                <MitumbaText tone="inverse" variant="caption" weight="bold">
                  CONSTRAINED AND FILLED
                </MitumbaText>
                <MitumbaText tone="inverse" variant="caption">
                  The clipping view grows to the fixed height, so this block fills it.
                </MitumbaText>
              </View>
            </Surface>

            <Surface elevation="raised" padding="spacious">
              <MitumbaText variant="title" weight="semibold">
                Long content at large font scale
              </MitumbaText>
              <MitumbaText>
                Padding, radius, and depth are fixed values rather than ratios, so the frame does
                not scale with the text. That is the deliberate trade-off: the copy reflows and the
                surface grows to contain it, and nothing here truncates the sentence to fit.
              </MitumbaText>
              <MitumbaText tone="secondary" variant="caption">
                Nothing constrains the height, so the surface grows with the text. Increase the
                device font size to check the reflow.
              </MitumbaText>
            </Surface>
          </ShowcaseSection>

          <ShowcaseSection title="Elevation">
            <MitumbaText tone="secondary">
              Semantic depth levels resolved for this platform. Every level keeps a background and
              border so hierarchy survives when the shadow is not rendered.
            </MitumbaText>
            <View style={styles.elevationGrid}>
              {(['flat', 'raised', 'overlay'] as const).map((level) => (
                <View key={level} style={[styles.elevationCard, elevation[level]]}>
                  <MitumbaText weight="semibold">{level}</MitumbaText>
                  <MitumbaText tone="secondary" variant="caption">
                    {elevationDescriptions[level]}
                  </MitumbaText>
                </View>
              ))}
            </View>
          </ShowcaseSection>

          <ShowcaseSection title="Semantic color">
            <View style={styles.colorGrid}>
              <View style={[styles.swatch, styles.brandSwatch]}>
                <MitumbaText tone="inverse" weight="bold">
                  Brand
                </MitumbaText>
              </View>
              <View style={[styles.swatch, styles.earthSwatch]}>
                <MitumbaText tone="inverse" weight="bold">
                  Earth
                </MitumbaText>
              </View>
              <View style={[styles.swatch, styles.infoSwatch]}>
                <MitumbaText tone="inverse" weight="bold">
                  Info
                </MitumbaText>
              </View>
              <View style={[styles.swatch, styles.errorSwatch]}>
                <MitumbaText tone="inverse" weight="bold">
                  Error
                </MitumbaText>
              </View>
            </View>
          </ShowcaseSection>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: mobileTheme.colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    padding: mobileTheme.spacing.xxl,
    gap: mobileTheme.spacing.xxxl,
  },
  hero: {
    gap: mobileTheme.spacing.md,
    paddingVertical: mobileTheme.spacing.xxl,
  },
  section: {
    gap: mobileTheme.spacing.lg,
  },
  sectionContent: {
    gap: mobileTheme.spacing.base,
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: mobileTheme.spacing.base,
  },
  skeletonLines: {
    flex: 1,
    gap: mobileTheme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: mobileTheme.spacing.base,
  },
  policyGrid: {
    gap: mobileTheme.spacing.base,
  },
  policyCard: {
    gap: mobileTheme.spacing.sm,
  },
  surfaceFixed: {
    height: 132,
  },
  surfaceFill: {
    flex: 1,
    gap: mobileTheme.spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: mobileTheme.semanticColors.text.brand,
    padding: mobileTheme.spacing.lg,
  },
  surfaceBleed: {
    alignItems: 'center',
    backgroundColor: mobileTheme.semanticColors.text.earth,
    paddingVertical: mobileTheme.spacing.xxl,
  },
  surfaceBleedBody: {
    padding: mobileTheme.spacing.lg,
  },
  elevationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: mobileTheme.spacing.lg,
  },
  elevationCard: {
    minWidth: 148,
    flexGrow: 1,
    gap: mobileTheme.spacing.sm,
    backgroundColor: mobileTheme.colors.surface,
    borderColor: mobileTheme.colors.border,
    borderRadius: mobileTheme.radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: mobileTheme.spacing.lg,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: mobileTheme.spacing.base,
  },
  swatch: {
    minWidth: 128,
    minHeight: 96,
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: mobileTheme.radius.lg,
    padding: mobileTheme.spacing.lg,
  },
  brandSwatch: {
    backgroundColor: mobileTheme.semanticColors.actions.primary.background,
  },
  earthSwatch: {
    backgroundColor: mobileTheme.semanticColors.text.earth,
  },
  infoSwatch: {
    backgroundColor: mobileTheme.semanticColors.text.info,
  },
  errorSwatch: {
    backgroundColor: mobileTheme.semanticColors.text.error,
  },
})
