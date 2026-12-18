import type { PublicComponent } from '../lib/props.js';
import * as group from '../lib/button-group.js';

export const ButtonGroup: PublicComponent<typeof group.ButtonGroup> = group.ButtonGroup;
export const ButtonGroupText: PublicComponent<typeof group.ButtonGroupText> = group.ButtonGroupText;
export const ButtonGroupSeparator: PublicComponent<typeof group.ButtonGroupSeparator> = group.ButtonGroupSeparator;
