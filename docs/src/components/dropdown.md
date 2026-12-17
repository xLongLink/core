---
title: Dropdown
section: Actions
order: 12
---

Open a menu of actions and settings from a button.

## Example

```jsx
export default function DisplayOptions() {
  const [numbers, setNumbers] = useState(true);
  const [density, setDensity] = useState('comfortable');

  return (
    <Dropdown
      trigger={<Button variant="outline">Display options</Button>}
      items={[
        { type: 'checkbox', label: 'Row numbers', checked: numbers, onCheckedChange: setNumbers },
        {
          type: 'submenu', label: 'Density',
          items: [{
            type: 'radio', label: 'Density', value: density, onValueChange: setDensity,
            options: [
              { label: 'Comfortable', value: 'comfortable' },
              { label: 'Compact', value: 'compact' }
            ]
          }]
        },
        { type: 'separator' },
        {
          label: 'Reset display', icon: 'rotate-ccw',
          onClick: () => {
            setNumbers(true);
            setDensity('comfortable');
          }
        }
      ]}
    />
  );
}
```

## Properties

### Dropdown

| Prop | Type | Default |
| --- | --- | --- |
| `trigger` | `string \| ReactElement` | - |
| `items` | `readonly DropdownItem[]` | - |
| `align` | `"start" \| "center" \| "end"` | `"start"` |
| `open` | `boolean` | - |
| `defaultOpen` | `boolean` | `false` |
| `onOpenChange` | `(open: boolean) => void` | - |

### DropdownItem

| Prop | Type | Default |
| --- | --- | --- |
| `action` | `{ label, onClick, icon?, disabled?, variant?, shortcut? }` | - |
| `separator` | `{ type: 'separator' }` | - |
| `group` | `{ type: 'group', label, items }` | - |
| `submenu` | `{ type: 'submenu', label, items, icon?, disabled? }` | - |
| `checkbox` | `{ type: 'checkbox', label, checked, onCheckedChange, icon?, disabled? }` | - |
| `radio` | `{ type: 'radio', label, value, onValueChange, options }` | - |
