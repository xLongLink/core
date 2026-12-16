---
title: Assets
icon: folder
order: 5
---

Use the dark variant on a dark background and the light variant on a light background.

```tsx
import darkLogo from '@xlonglink/core/brand/assets/longlink-logo-dark.svg';
import lightLogo from '@xlonglink/core/brand/assets/longlink-logo-light.svg';

<img src={dark ? darkLogo : lightLogo} alt="LongLink" width={32} />
```

For a logo with the name included, use `longlink-wordmark-dark.svg` or `longlink-wordmark-light.svg`.
