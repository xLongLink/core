import * as group from '../lib/button-group.js';
import { type PublicComponent, publicComponent } from '../lib/props.js';

export const ButtonGroup: PublicComponent<typeof group.ButtonGroup> = publicComponent(group.ButtonGroup);
export const ButtonGroupText: PublicComponent<typeof group.ButtonGroupText> = publicComponent(group.ButtonGroupText);
export const ButtonGroupSeparator: PublicComponent<typeof group.ButtonGroupSeparator> = publicComponent(
    group.ButtonGroupSeparator
);
