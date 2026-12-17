import * as React from 'react';
import * as box from '../layout/box.js';
import * as grid from '../layout/grid.js';
import * as stack from '../layout/stack.js';
import * as link from './action/link.js';
import * as card from './layout/card.js';
import * as menu from './layout/menu.js';
import * as tabs from './layout/tabs.js';
import * as icon from './display/icon.js';
import * as logo from './display/logo.js';
import * as text from './display/text.js';
import * as frame from './layout/frame.js';
import * as badge from './display/badge.js';
import * as empty from './display/empty.js';
import * as image from './display/image.js';
import * as button from './action/button.js';
import * as avatar from './display/avatar.js';
import * as heading from './display/heading.js';
import * as currency from './display/currency.js';
import * as progress from './display/progress.js';
import * as fileType from './display/file-type.js';
import * as timestamp from './display/timestamp.js';
import * as fileViewer from './display/file-viewer.js';
import type { PublicComponent, PublicProps } from './props.js';

export const Box: PublicComponent<typeof box.Box> = box.Box;
export const Stack: (props: Omit<PublicProps<Parameters<typeof stack.Stack>[0]>, 'as'>) => React.ReactNode =
    stack.Stack;
export const StackItem: PublicComponent<typeof stack.StackItem> = stack.StackItem;
export const Grid: PublicComponent<typeof grid.Grid> = grid.Grid;
export const GridItem: PublicComponent<typeof grid.GridItem> = grid.GridItem;
export const Heading: PublicComponent<typeof heading.Heading> = heading.Heading;
export const Text: PublicComponent<typeof text.Text> = text.Text;
export const Avatar: PublicComponent<typeof avatar.Avatar> = avatar.Avatar;
export const AvatarGroup: PublicComponent<typeof avatar.AvatarGroup> = avatar.AvatarGroup;
export const Image: PublicComponent<typeof image.Image> = image.Image;
export const Logo: PublicComponent<typeof logo.Logo> = logo.Logo;
export const Badge: PublicComponent<typeof badge.Badge> = badge.Badge;
export const FileType: PublicComponent<typeof fileType.FileType> = fileType.FileType;
export const Card: PublicComponent<typeof card.Card> = card.Card;
export const Button: PublicComponent<typeof button.Button> = button.Button;
export { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from './action/button-group.js';
export { Dropdown, type DropdownItem } from './action/dropdown.js';
export { Separator } from './layout/separator.js';
export { Dialog } from './layout/dialog.js';
export {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableRow,
    TableHead,
    TableCell,
    TableCaption
} from './display/table.js';
export { Pagination } from './action/pagination.js';
export const Timestamp: PublicComponent<typeof timestamp.Timestamp> = timestamp.Timestamp;
export const Progress: PublicComponent<typeof progress.Progress> = progress.Progress;
export const Tabs: PublicComponent<typeof tabs.Tabs> = tabs.Tabs;
export const Empty: PublicComponent<typeof empty.Empty> = empty.Empty;
export const Menu: PublicComponent<typeof menu.Menu> = menu.Menu;
export const Icon: PublicComponent<typeof icon.Icon> = icon.Icon;
export const Link: PublicComponent<typeof link.Link> = link.Link;
export const Currency: PublicComponent<typeof currency.Currency> = currency.Currency;
export const FileViewer: PublicComponent<typeof fileViewer.FileViewer> = fileViewer.FileViewer;
export const Frame: PublicComponent<typeof frame.Frame> = frame.Frame;

export const useState = React.useState;
export const useEffect = React.useEffect;
export const useMemo = React.useMemo;
export const useRef = React.useRef;
export { z } from 'zod';
export { useApi } from './hooks/use-api.js';
export { useForm, type FormOptions } from './hooks/use-form.js';
export { useConfirm, type ConfirmationOptions } from './hooks/use-confirm.js';
export { Form, Controller } from './form/form.js';
export { Field } from './form/field.js';
export { Input } from './form/input.js';
export { Textarea } from './form/textarea.js';
export { Checkbox } from './form/checkbox.js';
export { Switch } from './form/switch.js';
export { Slider } from './form/slider.js';
export { Select } from './form/select.js';
export { Combobox } from './form/combobox.js';
export { RadioGroup } from './form/radio.js';
export type { FormOption } from './form/fields.js';
export type {
    MapCoordinate,
    MapViewport,
    MapMarker,
    MapRoute,
    MapArc,
    MapGeography,
    MapControlsOptions
} from './maps/types.js';
export type { ChartSeries, SankeyNode, SankeyLink } from './charts/types.js';

export {
    useTable,
    dataGridFeatures,
    type DataGridFeatures,
    type ColumnDef,
    type CellContext,
    type RowSelectionState,
    type SortingState
} from './hooks/use-table.js';
export {
    DataGrid,
    DataGridContainer,
    DataGridTable,
    DataGridTableRowSelect,
    DataGridTableRowSelectAll,
    DataGridColumnHeader,
    DataGridPagination,
    DataGridScrollArea,
    type DataGridTableInstance,
    type DataGridProps,
    type DataGridColumn,
    type DataGridColumnMeta
} from './display/data-grid.js';

export { Filters, createFilterQuery, flattenFilterConditions } from './display/filters.js';
