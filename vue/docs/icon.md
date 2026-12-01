# Icon (`t-icon`)

## Mô tả

Icon đã khai báo theo tên. Component SVG đăng ký qua `defineIcon`, rồi render bằng `name`.


## Ví dụ sử dụng

```ts
import { defineIcon } from "@toife/vue";
import Back from "@/assets/icons/arrow-left-long-line.svg";
import Close from "@/assets/icons/close-line.svg";

defineIcon("back", Back);
defineIcon({
  close: Close,
});
```

```vue
<t-icon name="back" />
<t-icon name="close" size="small" role="danger" />
<t-icon name="back" size="1.4rem" />
```

`defineIcon("back", Back)` đăng ký một icon. `defineIcon({ close: Close })` đăng ký nhiều icon. Tên đã có thì giữ nguyên, không ghi đè.

`icon.resolve(name)` trả component đã đăng ký (menu, sidebar). `icon.has(name)` kiểm tra tên đó đã được khai báo chưa.

`createToife()` cũng có `defineIcon` — cùng registry với hàm export.

## Props

| Prop | Kiểu | Mặc định | Mô tả |
|------|------|----------|-------|
| `name` | `string` | — | Tên đã khai báo |
| `size` | `string` hoặc `number` | `standard` | Tên size của theme dùng `--t-control-mark-size`. Chuỗi CSS hoặc số (px) ghi `--t-size` |
| `role` | `string` | — | Tô màu khi theme có token `color` cho role đó. Không kế thừa role của `t-app` |

## Events (emit)

Không emit event.

## Expose

Không có (`defineExpose` không được khai báo).

## Provider / Inject

Không provide/inject.
