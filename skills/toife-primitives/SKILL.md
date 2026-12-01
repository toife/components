---
name: toife-primitives
description: >-
  Use Toife primitive components: t-button, t-avatar, t-badge, t-icon, t-image, t-tag, t-callout,
  t-skeleton, t-progress, t-gesture-indicator. Use when adding CTAs, avatars, icons,
  counts, status chips, callouts, placeholders, progress bars, images, or sheet drag handles.
---

# Toife primitives

Core types: `@toife/components/core/features/{button,avatar,badge,icon,image,tag,callout,skeleton,progress,gesture-indicator}`.

Theme (`role`, `shape`, `size`) falls back to `t-app` except `t-image`.

## Button — `t-button`

Use instead of `<button>`. Native `@click` only (no custom emit).

```vue
<t-button variant="fill" size="large" :loading="saving" @click="save">Save</t-button>
<t-button variant="outline" block role="danger">Delete</t-button>
<t-button variant="text" @click="cancel">Cancel</t-button>
```

| Prop | Default | Notes |
|------|---------|-------|
| `variant` | `fill` | `fill` \| `outline` \| `text` |
| `size` | `standard` | `small` \| `standard` \| `large` |
| `block` | `false` | Full width |
| `loading` | `false` | Shows loader slot |
| `role` | App | `primary`, `danger`, `mode`, `reverse`, … |
| `shape` | App | |

Slot: default label. Slot `loading` for custom spinner.

Lamtoi: primary CTA is often `block size="large"`; header back is `variant="text"`; sidebar icons toggle `role` between `mode` and `reverse`.

## Avatar — `t-avatar`

```vue
<t-avatar size="32px" shape="pill" :src="user.avatar">{{ initials }}</t-avatar>
<t-avatar size="72px" shape="pill">{{ avatarLabel }}</t-avatar>
```

Props: `src`, `size` (string or number), `shape`, `role`, `divider`. Default slot = fallback (initials).

## Icon — `t-icon`

Named SVG. Register once, then render by `name`. Does **not** inherit App `role`.

```ts
import { defineIcon, icon } from "@toife/vue";

defineIcon({ back: Back, close: Close });
icon.resolve("back");
```

```vue
<t-icon name="back" />
<t-icon name="close" size="small" role="danger" />
<t-icon name="back" size="1.4rem" />
```

| Prop | Default | Notes |
|------|---------|-------|
| `name` | | Registered name. Missing names warn once |
| `size` | `standard` | A theme size name uses `--t-control-mark-size`. A CSS length or number (px) sets `--t-size` |
| `role` | | Tints only when passed. Does not fall back to App |

`defineIcon(name, component)` registers one. `defineIcon({ name: component })` registers many. A name that already exists is left as-is. `createToife()` exposes the same method. `icon.resolve` / `icon.has` read the registry (menus still store the resolved component).

## Image — `t-image`

```vue
<t-image :src="url" :default-src="fallbackUrl" />
```

Does **not** inject App. `defaultSrc` is the error/empty fallback.

## Badge — `t-badge`

Wrapper. Default slot is the host. The marker is a compact tag on an edge or corner.

```vue
<t-badge content="3" role="danger">
  <t-button variant="outline">Inbox</t-button>
</t-badge>
<t-badge content="new" role="success" variant="outline" placement="bottom-left">
  <t-button variant="outline">Saved</t-button>
</t-badge>
<t-badge role="info" dot placement="top">
  <t-avatar size="32px" />
</t-badge>
```

| Prop | Default | Notes |
|------|---------|-------|
| `content` | | Marker label. Slot `content` overrides it |
| `placement` | `top-right` | `top` \| `right` \| `bottom` \| `left` \| `top-left` \| `top-right` \| `bottom-left` \| `bottom-right` |
| `variant` | `fill` | `fill` \| `outline` \| `text` |
| `size` | `small` | Marker only. `small` \| `standard` \| `large` |
| `dot` | `false` | Circle, ignores the label |
| `role`, `shape` | Theme | `mode`, `reverse`, `primary`, `success`, `info`, `warning`, `danger` |

The marker is hidden when there is no `content`, no `content` slot, and `dot` is false. It sits half outside the host (`translate 50%`) and does not receive pointer events.

## Tag — `t-tag`

Status / count chip. Same variants as Button.

```vue
<t-tag role="danger" size="small">{{ count }}</t-tag>
<t-tag :role="statusRole" size="small">{{ status }}</t-tag>
```

Lamtoi status map: `active → success`, `upcoming → warning`, else `primary`.

| Prop | Default |
|------|---------|
| `variant` | `fill` (`outline` \| `text`) |
| `size` | `standard` |
| `role`, `shape` | Theme |

## Callout — `t-callout`

Short notice. Same roles as Button / Tag.

```vue
<t-callout role="success">Saved.</t-callout>
<t-callout role="warning" variant="outline" closable @close="dismiss">Expires in 3 days.</t-callout>
<t-callout role="info" direction="right" closable @close="dismiss">Mirrored notice.</t-callout>
```

| Prop | Default | Notes |
|------|---------|-------|
| `variant` | `accent` | `accent` side border (left when direction is left, right when direction is right). `outline` border on all four sides |
| `closable` | `false` | Close button. Position follows `direction`. Emits `close`; parent removes the callout |
| `direction` | App | `left` \| `right`. Flips text and the close button |
| `size` | `standard` | |
| `role`, `shape` | Theme | |

Slot `close` replaces the default `×`.

## Skeleton — `t-skeleton`

Loading placeholder.

```vue
<t-skeleton width="120px" height="16px" />
<t-skeleton :width="64" :height="64" shape="pill" />
```

Props: `width`, `height` (string or number), `role`, `shape`.

## Progress — `t-progress`

Determinate or indeterminate progress. `variant` here is **not** fill/outline/text.

```vue
<t-progress :value="60" />
<t-progress variant="circle" :value="60" role="success">60%</t-progress>
<t-progress indeterminate />
<t-progress variant="circle" indeterminate size="large" />
```

| Prop | Default | Notes |
|------|---------|-------|
| `variant` | `bar` | `bar` \| `circle` |
| `value` | `0` | Current value |
| `max` | `100` | Ceiling |
| `indeterminate` | `false` | Animated, ignores `value` visually |
| `size` | `standard` | `small` \| `standard` \| `large` |
| `role`, `shape` | Theme | `shape` applies to bar track |

Default slot: label (beside bar track, centered in circle).

## Gesture indicator — `t-gesture-indicator`

Drag handle for sheets. Modal already renders one when `indicator` is true. Use only with custom `t-present`.

Props: `placement`, `role`.
