import { Hatch, Stroke } from '@xlonglink/core/react';
import { Grid } from '@xlonglink/core/ui/grid';
import { Monitor } from 'lucide-react';
import { ViewCard } from '../../view-card.jsx';

export const frontmatter = { title: 'Display', icon: Monitor, order: 5, group: 'Display' };

/** Show the current view's child pages. */
export default function Cards() {
    return (
        <Grid columns={{ base: 1, sm: 2, lg: 3 }}>
            <ViewCard to="/components/avatar" title="Avatar">
                <Hatch d="M76 79q28-38 58 0-29 27-58 0z" />
                <Stroke d="M67 55a38 38 0 1 0 76 0 38 38 0 1 0-76 0M91 44a14 14 0 1 0 28 0 14 14 0 1 0-28 0M76 79q28-38 58 0" />
                <Stroke color="accent" d="M139 83a10 10 0 1 0 20 0 10 10 0 1 0-20 0M145 83l3 3 6-7" />
            </ViewCard>
            <ViewCard to="/components/badge" title="Badge">
                <Hatch d="M50 73q7 5 16 4h80q15 0 22-12-2 18-21 18H66q-12 0-16-10z" />
                <Stroke d="M62 34h86a21 21 0 0 1 0 42H62a21 21 0 0 1 0-42zM92 55h52" />
                <Stroke color="accent" d="M59 55l8 8 15-17M148 24l5-12m7 16 10-9" />
            </ViewCard>
            <ViewCard to="/components/currency" title="Currency">
                <Hatch d="M42 84h137V37h5v53H42z" />
                <Stroke d="M36 30h138v53H36zM42 25h126M50 56h14m82 0h14M85 56a20 20 0 1 0 40 0 20 20 0 1 0-40 0" />
                <Stroke color="accent" d="M112 47c-16-8-21 6-6 9s7 16-9 8m8-24v31" />
            </ViewCard>
            <ViewCard to="/components/data-grid" title="DataGrid">
                <Hatch d="M59 15h117v20H59z" />
                <Stroke d="M34 15h142v80H34zM34 35h142M34 55h142M34 75h142M59 15v80m69-80v80M69 25h31m40 0h22M42 41h9v8h-9zM42 81h9v8h-9z" />
                <Stroke color="accent" d="M42 64l5 5 9-11M68 65h46m26 0h19" />
            </ViewCard>
            <ViewCard to="/components/empty" title="Empty">
                <Hatch d="M47 82h116v13H47z" />
                <Stroke d="M67 52l-20 30h116l-20-30H67zM47 82v13h116V82M75 66h60" />
                <Stroke color="accent" d="M105 12v24M76 21l13 18m45-18-13 18" />
            </ViewCard>
            <ViewCard to="/components/file-type" title="FileType">
                <Hatch d="M78 98h63V41h6v62H78z" />
                <Stroke d="M71 12h47l22 23v62H71zM118 12v23h22M83 45h39m-39 9h26" />
                <Stroke
                    color="accent"
                    d="M58 64h64v23H58zM71 81V70h6q7 6 0 6h-6M87 70v11h4q9-6 0-11zM104 81V70h9m-9 5h7"
                />
            </ViewCard>
            <ViewCard to="/components/file-viewer" title="FileViewer">
                <Hatch d="M50 22h7v72h41v6H50z" />
                <Stroke d="M57 15h61l19 19v12m-19-31v19h19M57 15v79h48M71 34h33M71 46h29M71 58h18M71 70h15" />
                <Stroke color="accent" d="M103 65a22 22 0 1 0 44 0 22 22 0 1 0-44 0m38 16 20 18M115 65h20m-10-10v20" />
            </ViewCard>
            <ViewCard to="/components/heading" title="Heading">
                <Hatch d="M62 24h6v58h-6zM110 24h6v58h-6z" />
                <Stroke d="M43 23h31M43 83h31M58 23v60M91 23h31M91 83h31M106 23v60M58 52h48" />
                <Stroke color="accent" d="M137 47l15-11v47m-14 0h29" />
            </ViewCard>
            <ViewCard to="/components/icon" title="Icon">
                <Hatch d="M105 27v45L86 83l6-21-17-14 22-2z" />
                <Stroke d="M62 32V15h17m52 0h17v17m0 45v17h-17m-52 0H62V77" />
                <Stroke color="accent" d="M105 22l10 21 24 3-18 17 5 24-21-12-22 12 5-24-18-17 25-3z" />
            </ViewCard>
            <ViewCard to="/components/image" title="Image">
                <Hatch d="M110 73l19-18 41 35v3h-40z" />
                <Stroke d="M40 17h130v76H40zM40 77l37-37 53 53m-20-20 19-18 41 35" />
                <Stroke color="accent" d="M123 36a10 10 0 1 0 20 0 10 10 0 1 0-20 0M58 58l13 2 7-9 9 6 5-2" />
            </ViewCard>
            <ViewCard to="/components/logo" title="Logo">
                <Hatch d="M68 77l37-68 6 11-31 57z" />
                <Stroke d="M68 77l37-68 6 11-31 57zM93 63l21-37 6 11-15 26zM90 68h44l5 9H85z" />
                <Stroke color="accent" d="M66 84h76l5 9H61z" />
            </ViewCard>
            <ViewCard to="/components/progress" title="Progress">
                <Hatch d="M37 45h88v20H37z" />
                <Stroke d="M36 44h138v22H36zM36 75v5m35-5v5m34-5v5m34-5v5m35-5v5" />
                <Stroke color="accent" d="M126 36l-5-7h10zM126 45v20" />
            </ViewCard>
            <ViewCard to="/components/separator" title="Separator">
                <Hatch d="M48 20h76v4H48z" />
                <Stroke d="M49 22h75M49 34h111M49 76h111M49 88h65" />
                <Stroke color="accent" d="M30 55h150" />
            </ViewCard>
            <ViewCard to="/components/table" title="Table">
                <Hatch d="M39 19h132v18H39z" />
                <Stroke d="M39 19h132v72H39zM39 37h132M39 55h132M39 73h132M91 19v72m41-72v72M50 46h29M50 64h20M50 82h25" />
                <Stroke color="accent" d="M101 46h20m-20 18h12m-12 18h18" />
            </ViewCard>
            <ViewCard to="/components/text" title="Text">
                <Hatch d="M46 20h51v6H46z" />
                <Stroke d="M46 23h118M46 39h93M46 55h118M46 71h106M46 87h70" />
                <Stroke color="accent" d="M46 60h51m-50 1h46" />
            </ViewCard>
            <ViewCard to="/components/timestamp" title="Timestamp">
                <Hatch d="M54 24h88v15H54z" />
                <Stroke d="M53 23h90v63H53zM53 40h90M73 14v17m50-17v17M66 54h7m10 0h7m10 0h7M66 68h7m10 0h7" />
                <Stroke color="accent" d="M111 73a24 24 0 1 0 48 0 24 24 0 1 0-48 0M135 57v16l11 6" />
            </ViewCard>
        </Grid>
    );
}
