# @mitumba/mobile-ui

## 0.3.0

### Minor Changes

- 637c785: Add an optional `labelStyle` prop to `MitumbaButton`, composed after the button's own label styles, so a host can apply its own font family to button labels.

## 0.2.0

### Minor Changes

- d21f106: Add an optional leading `icon` render prop to `MitumbaButton`, sized per button size and drawn in the variant's foreground colour.
- f62f537: Add a native reduced-motion policy with a shared system hook and deterministic scoped overrides.
- c9879fc: Add a native elevation policy with three semantic levels mapped separately for Android and iOS.
- 0d8f462: Add `IconButton`, an icon-only action with a required accessible name, a guaranteed 44, 48 or 56 point target, the button variants, and disabled and loading states.
- 1108992: Add `Surface`, a non-interactive container with semantic tone, radius, spacing, border, and elevation.
- 4b93fbc: Add `Progress`, a linear progress bar. With a `value` it exposes the progressbar role and its range and value; without one it announces busy and sweeps, or shows a steady fill under reduced motion.
- 0543f10: Add `Skeleton`, a decorative loading placeholder in text, circle and rectangle shapes. It is hidden from assistive technology, and its pulse is one shared native animation that stops under reduced motion.

## 0.1.0

### Minor Changes

- 7ea3747: Publish the initial native theme adapter and accessible text and button primitives for React Native and Expo.

This changelog is maintained by Changesets.

## 0.0.0

Version `0.0.0` reserves the npm name under the `bootstrap` tag and is deprecated as a bootstrap-only artifact. The GitHub Actions OIDC trusted publisher is configured; the queued initial Changeset will create the first supported `0.1.0` release after the scaffold and generated release pull requests are reviewed and merged.
