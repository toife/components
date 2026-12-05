# Contextual (`t-contextual`)

## Mô tả

Cùng cách điều khiển với `t-modal`: truyền `visible`, đóng qua `@close`. Nội dung là slot mặc định, đặt trên `t-present` với `placement="point"`. Có `point` thì dùng `point`. Không có thì lấy `x` / `y` từ `event`.


## Ví dụ sử dụng

```vue
<script setup lang="ts">
import { ref } from "vue";

const visible = ref(false);
const pointer = ref<MouseEvent>();

const openAt = (event: MouseEvent) => {
  pointer.value = event;
  visible.value = true;
};
</script>

<template>
  <t-button @click="openAt" @contextmenu.prevent="openAt">Mở</t-button>

  <t-contextual :visible="visible" :event="pointer" @close="visible = false">
    <div class="padding-2">Nội dung tại điểm bấm</div>
  </t-contextual>
</template>
```

> `event` là object sự kiện (`clientX`, `clientY`), đơn vị px. Truyền `point` thì tọa độ lấy từ `point`.

## Props

| Prop | Kiểu | Mặc định | Mô tả |
|------|------|----------|-------|
| `keepalive` | `boolean` | `false` | Giữ slot khi đóng |
| `visible` | `boolean` | `false` |  |
| `backdrop` | `display`, `none`, `transparent` | `transparent` |  |
| `point` | `ContextualPoint` | — | `{ x, y }`. Có giá trị thì không đọc `event` |
| `event` | `ContextualPointer` | — | Object sự kiện. Dùng khi không truyền `point` |
| `style` | `unknown` | — |  |
| `class` | `unknown` | — |  |
| `duration` | `number` | `200` | ms |
| `teleport` | `string` | — | CSS selector |

### `ContextualPoint`

| Thuộc tính | Kiểu | Mô tả |
|------------|------|--------|
| `x` | `number` | Trục ngang (px) |
| `y` | `number` | Trục dọc (px) |

### `ContextualPointer`

| Thuộc tính | Kiểu | Mô tả |
|------------|------|--------|
| `clientX` | `number` | `x` (px) |
| `clientY` | `number` | `y` (px) |

## Events (emit)

- **`close`** — `type?: string` (`backdrop`, `escape`)

## Expose

- `open()` — hiện
- `close()` — ẩn

## Chi tiết

Bọc **`Present`** với `placement="point"`. Có `point` thì ghi biến `x` / `y` từ `point`. Không có thì lấy `clientX` / `clientY` của `event`. Backdrop và Escape phát `close` như modal.
