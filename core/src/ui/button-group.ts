import { publicComponent, type PublicComponent } from '../lib/props.js';
import * as group from '../lib/button-group.js';

export const ButtonGroup: PublicComponent<typeof group.ButtonGroup> = publicComponent(group.ButtonGroup);
export const ButtonGroupText: PublicComponent<typeof group.ButtonGroupText> = publicComponent(group.ButtonGroupText);
export const ButtonGroupSeparator: PublicComponent<typeof group.ButtonGroupSeparator> = publicComponent(
    group.ButtonGroupSeparator
);
