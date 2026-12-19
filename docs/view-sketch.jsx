import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/react';

const axes = 'M40 16v74h134M34 35h6m-6 27h6';
const streets = 'M37 18h136v74H37zM37 46l49-28M37 77l39-21 18 36M113 18l60 32m-21-32-39 74m23-44 37 23';
const drawings = {
    '/views/hooks': (
        <>
            <Stroke d="M59 57C48 25 84 9 109 21l-9-11m9 11-14 3M151 49c13 32-19 53-49 42l10 10m-10-10 14-4" />
            <Hatch d="M44 66h29v21H44zM138 27h29v21h-29z" />
            <Stroke fill={paper} d="M40 61h29v21H40zM134 22h29v21h-29z" />
            <Stroke d="M48 71h13m81-39h13M69 71h12l9-9m44-30h-9l-8 10" />
            <Stroke
                color="accent"
                d="M94 39c-13 0-6 14-15 16 10 1 3 16 15 16m21-32c14 0 6 14 16 16-10 1-3 16-16 16m-5-32-11 32"
            />
        </>
    ),
    '/views/layout': (
        <g transform="rotate(-4 105 55)">
            <Hatch d="M45 23h131v77H45z" />
            <Stroke fill={paper} d="M39 16h131v77H39z" />
            <Stroke d="M39 32h131M47 24h1m6 0h1m6 0h1M75 32v61M85 42h32v41H85zM126 42h34v17h-34z" />
            <Hatch d="M126 66h34v17h-34z" />
            <Stroke color="accent" d="M48 42h18v41H48zM52 50h10m-10 7h7m-7 7h9" />
        </g>
    ),
    '/views/action': (
        <>
            <Hatch d="M50 39h109v39H50z" />
            <Stroke fill={paper} d="M44 32h108v39H44z" />
            <Stroke d="M62 52h34m-10-10 11 10-11 10M33 47l-11-2m16-18-12-11m29 6-2-12" />
            <Stroke color="accent" fill={paper} d="M115 51l13 44 8-15 17 18 9-9-18-17 16-6z" />
            <Stroke color="accent" d="M111 40l-4-12m14 13 7-12m-22 26-6 3m5-12-9-5" />
        </>
    ),
    '/views/display': (
        <>
            <g transform="rotate(-10 95 54)">
                <Hatch d="M43 18h103v70H43z" />
            </g>
            <g transform="rotate(5 110 55)">
                <Stroke fill={paper} d="M57 17h109v78H57z" />
                <Stroke d="M65 25h93v52H65zM66 69l25-25 33 33m-14-14 17-16 31 28M66 86h37" />
                <Hatch d="M66 70l25-26 33 33H66z" />
                <circle cx="137" cy="37" r="7" stroke="var(--primary)" strokeWidth="2" />
                <Stroke color="accent" d="M134 86h17m-5-5 5 5-5 4" />
            </g>
        </>
    ),
    '/views/form': (
        <g transform="rotate(-5 105 55)">
            <Hatch d="M60 21h82v82H60z" />
            <Stroke fill={paper} d="M55 16h81v82H55z" />
            <Stroke fill={paper} d="M79 12h10c0-10 13-10 13 0h9v12H79z" />
            <Stroke d="M67 35h12v12H67zM67 55h12v12H67zM67 75h12v12H67zM89 41h34M89 61h26M89 81h14" />
            <Stroke color="accent" d="M68 39l6 5 10-13M68 59l6 5 10-13" />
            <Stroke fill={paper} d="M114 89l4-15 45-41 11 11-46 41zM118 74l10 11m28-45 10 11" />
            <Stroke color="accent" d="M124 79l37-34" />
        </g>
    ),
    '/views/charts': (
        <>
            <Stroke d="M39 18v73h137M53 91V68h17v23m44 0V53h17v38" />
            <Hatch d="M83 90V46h17v44zM144 90V32h17v58z" />
            <Stroke color="accent" d="M51 54l38-25 30 10 42-26m-15 1 15-1-5 13" />
            <Stroke d="M33 34h6m-6 19h6m-6 19h6M61 91v5m30-5v5m31-5v5m30-5v5" />
        </>
    ),
    '/views/maps': (
        <>
            <Stroke d="M34 35l44-13 48 15 45-14 6 60-48 15-52-15-45 13zM78 22l-1 61m49-46 3 61" />
            <Hatch d="M34 35l44-13-1 15-44 24zM99 90l20-23 9 4 1 27zM145 57l28-16 4 42-19 6z" />
            <Stroke d="M33 78l44-26 25 7 25-12m-50 5 14-25m38 49 23-16 21 5" />
            <path stroke="var(--primary)" strokeDasharray="4 5" strokeWidth="2" d="M52 80Q82 49 107 73T150 47" />
            <Stroke color="accent" fill={paper} d="M107 72C102 61 83 43 83 31a24 24 0 0 1 48 0c0 14-19 32-24 41z" />
            <circle cx="107" cy="31" r="9" stroke="var(--primary)" strokeWidth="2" />
        </>
    ),
    '/hooks/use-confirm': drawing(
        'M42 22h126v68H42zM56 36h62M56 47h93M103 61h49v18h-49z',
        'M120 69l6 6 12-13',
        'M60 61h32v18H60z'
    ),
    '/hooks/use-table': drawing(
        'M52 23h106v64H52zM52 43h106M52 65h106M87 23v64m34-64v64',
        'M40 22c-15 0 0 33-16 33 16 0 1 32 16 32M170 22c15 0 0 33 16 33-16 0-1 32-16 32',
        'M52 23h106v20H52z'
    ),
    '/components/box': drawing(
        'M49 35l55-22 57 20-55 23zM49 35v42l57 21 55-24V33M106 56v42',
        'M68 28l56 21v18l12-5V44L80 23',
        'M49 35l57 21v42L49 77z'
    ),
    '/components/card': drawing(
        'M45 19h120v72H45zM96 38h53M96 49h37M60 68h88M60 78h59',
        'M61 53l9-10 5 5 6-8 7 13z',
        'M52 92h114V26h6v72H52z'
    ),
    '/components/dialog': drawing(
        'M32 16h146v80H32zM32 29h146M45 22h1m7 0h1M59 38h94v46H59zM70 50h37M70 59h57',
        'M136 46l8 8m0-8-8 8M114 69h28v8h-28z',
        'M64 85h90V44h6v46H64z'
    ),
    '/components/frame': drawing(
        'M36 16h138v78H36zM36 36h138M36 75h138M48 25h30m54 60h13m8 0h9',
        'M143 26h18m-9-7v13M49 84h32',
        'M47 45h116v21H47z'
    ),
    '/components/grid': drawing(
        'M40 20h37v30H40zM87 20h37v30H87zM134 20h37v30h-37zM134 60h37v30h-37z',
        'M40 60h84v30H40zM52 75h60m-54-6-6 6 6 6m48-12 6 6-6 6',
        'M87 20h37v30H87z'
    ),
    '/components/menu': drawing(
        'M39 16h132v78H39zM101 16v78M51 31h6m7 0h23M51 68h6m7 0h21M51 82h6m7 0h14M114 33h40m-40 13h30',
        'M46 41h47v17H46zM55 50h24m5-4 4 4-4 4',
        'M114 58h43v24h-43z'
    ),
    '/components/stack': drawing(
        'M105 12l65 25-65 24-65-24zM40 70l65 26 65-26',
        'M40 53l65 26 65-26',
        'M40 37l65 24 65-24v7l-65 24-65-24z'
    ),
    '/components/tabs': drawing(
        'M36 37h138v55H36zM36 37V19h40v18m57 0V19h41v18M49 28h15m81 0h15M51 53h75M51 65h106M51 77h83',
        'M82 37V14h45v23M94 25h21',
        'M82 34h45v4H82z'
    ),
    '/components/button': drawing(
        'M53 32h104q9 0 9 9v25q0 9-9 9H53q-9 0-9-9V41q0-9 9-9zM90 54h51',
        'M61 54h17m-9-9v18M155 22l7-11m4 17 14-7',
        'M48 74h112l6-5-3 12H53z'
    ),
    '/components/button-group': drawing(
        'M29 33h152v44H29zM79 33v44m51-44v44M62 46l-11 9 11 9m87-18 11 9-11 9',
        'M92 55h25m-13-12v24',
        'M34 78h150v6H34z'
    ),
    '/components/dropdown': drawing(
        'M58 10h94v24H58zM69 22h37M58 41h94v59H58zM71 53h55M71 89h37',
        'M130 19l6 6 6-6M71 71h42m16 0 4 4 8-9',
        'M153 47h6v56H65v-3h88z'
    ),
    '/components/link': drawing(
        'M94 41l-14-1Q68 39 60 48L45 63c-19 21 10 46 30 28l22-21q7-7 5-14M116 69l14 1q12 1 20-8l15-15c19-21-10-46-30-28l-22 21q-7 7-5 14',
        'M80 75l50-40M73 29l-7-12m22 9V11m48 70 7 12m-22-9v15',
        'M44 82q14 15 29 3L97 64 75 91Q56 106 44 82z'
    ),
    '/components/pagination': drawing(
        'M39 46l-10 9 10 9M171 46l10 9-10 9M50 39h30v32H50zM130 39h30v32h-30zM61 51l5-4v16m-4 0h8m70-13q12-7 10 1l-5 4q11 2 3 8h-9',
        'M89 36h32v38H89zM99 50q4-8 10-2t-9 15h12',
        'M93 75h31v5H93z'
    ),
    '/components/avatar': drawing(
        'M67 55a38 38 0 1 0 76 0 38 38 0 1 0-76 0M91 44a14 14 0 1 0 28 0 14 14 0 1 0-28 0M76 79q28-38 58 0',
        'M139 83a10 10 0 1 0 20 0 10 10 0 1 0-20 0M145 83l3 3 6-7',
        'M76 79q28-38 58 0-29 27-58 0z'
    ),
    '/components/badge': drawing(
        'M62 34h86a21 21 0 0 1 0 42H62a21 21 0 0 1 0-42zM92 55h52',
        'M59 55l8 8 15-17M148 24l5-12m7 16 10-9',
        'M50 73q7 5 16 4h80q15 0 22-12-2 18-21 18H66q-12 0-16-10z'
    ),
    '/components/currency': drawing(
        'M36 30h138v53H36zM42 25h126M50 56h14m82 0h14M85 56a20 20 0 1 0 40 0 20 20 0 1 0-40 0',
        'M112 47c-16-8-21 6-6 9s7 16-9 8m8-24v31',
        'M42 84h137V37h5v53H42z'
    ),
    '/components/data-grid': drawing(
        'M34 15h142v80H34zM34 35h142M34 55h142M34 75h142M59 15v80m69-80v80M69 25h31m40 0h22M42 41h9v8h-9zM42 81h9v8h-9z',
        'M42 64l5 5 9-11M68 65h46m26 0h19',
        'M59 15h117v20H59z'
    ),
    '/components/empty': drawing(
        'M67 52l-20 30h116l-20-30H67zM47 82v13h116V82M75 66h60',
        'M105 12v24M76 21l13 18m45-18-13 18',
        'M47 82h116v13H47z'
    ),
    '/components/file-type': drawing(
        'M71 12h47l22 23v62H71zM118 12v23h22M83 45h39m-39 9h26',
        'M58 64h64v23H58zM71 81V70h6q7 6 0 6h-6M87 70v11h4q9-6 0-11zM104 81V70h9m-9 5h7',
        'M78 98h63V41h6v62H78z'
    ),
    '/components/file-viewer': drawing(
        'M57 15h61l19 19v12m-19-31v19h19M57 15v79h48M71 34h33M71 46h29M71 58h18M71 70h15',
        'M103 65a22 22 0 1 0 44 0 22 22 0 1 0-44 0m38 16 20 18M115 65h20m-10-10v20',
        'M50 22h7v72h41v6H50z'
    ),
    '/components/heading': drawing(
        'M43 23h31M43 83h31M58 23v60M91 23h31M91 83h31M106 23v60M58 52h48',
        'M137 47l15-11v47m-14 0h29',
        'M62 24h6v58h-6zM110 24h6v58h-6z'
    ),
    '/components/icon': drawing(
        'M62 32V15h17m52 0h17v17m0 45v17h-17m-52 0H62V77',
        'M105 22l10 21 24 3-18 17 5 24-21-12-22 12 5-24-18-17 25-3z',
        'M105 27v45L86 83l6-21-17-14 22-2z'
    ),
    '/components/image': drawing(
        'M40 17h130v76H40zM40 77l37-37 53 53m-20-20 19-18 41 35',
        'M123 36a10 10 0 1 0 20 0 10 10 0 1 0-20 0M58 58l13 2 7-9 9 6 5-2',
        'M110 73l19-18 41 35v3h-40z'
    ),
    '/components/logo': drawing(
        'M68 77l37-68 6 11-31 57zM93 63l21-37 6 11-15 26zM90 68h44l5 9H85z',
        'M66 84h76l5 9H61z',
        'M68 77l37-68 6 11-31 57z'
    ),
    '/components/progress': drawing(
        'M36 44h138v22H36zM36 75v5m35-5v5m34-5v5m34-5v5m35-5v5',
        'M126 36l-5-7h10zM126 45v20',
        'M37 45h88v20H37z'
    ),
    '/components/separator': drawing('M49 22h75M49 34h111M49 76h111M49 88h65', 'M30 55h150', 'M48 20h76v4H48z'),
    '/components/table': drawing(
        'M39 19h132v72H39zM39 37h132M39 55h132M39 73h132M91 19v72m41-72v72M50 46h29M50 64h20M50 82h25',
        'M101 46h20m-20 18h12m-12 18h18',
        'M39 19h132v18H39z'
    ),
    '/components/text': drawing(
        'M46 23h118M46 39h93M46 55h118M46 71h106M46 87h70',
        'M46 60h51m-50 1h46',
        'M46 20h51v6H46z'
    ),
    '/components/timestamp': drawing(
        'M53 23h90v63H53zM53 40h90M73 14v17m50-17v17M66 54h7m10 0h7m10 0h7M66 68h7m10 0h7',
        'M111 73a24 24 0 1 0 48 0 24 24 0 1 0-48 0M135 57v16l11 6',
        'M54 24h88v15H54z'
    ),
    '/components/checkbox': drawing(
        'M45 24h26v26H45zM45 63h26v26H45zM87 37h75m-75 39h55',
        'M50 34l10 10 19-26',
        'M87 34h75v6H87z'
    ),
    '/components/combobox': drawing(
        'M39 14h132v30H39zM141 26l7 7 7-7M39 50h132v46H39zM55 64h63M55 82h82',
        'M51 27a7 7 0 1 0 14 0 7 7 0 1 0-14 0m12 5 6 6M79 21v16M142 63l5 5 10-11',
        'M46 97h130V56h5v46H46z'
    ),
    '/components/controller': drawing(
        'M31 36h45v38H31zM42 55h23M134 36h45v38h-45zM145 55h23m-12-11v22',
        'M78 46h51m-8-8 8 8-8 8m10 11H80l8-8m-8 8 8 8',
        'M35 75h45V40h5v40H35z'
    ),
    '/components/field': drawing(
        'M39 40h132v33H39zM50 56h43M40 85h73',
        'M99 47v18m-4-18h8m-8 18h8M111 19v13m-6-10 12 7m-12 0 12-7',
        'M40 21h57v8H40z'
    ),
    '/components/filters': drawing(
        'M39 19h132l-54 46v22l-24 9V65zM60 37h90',
        'M78 49h54M94 65h23',
        'M39 19h132l-20 17H60z'
    ),
    '/components/form': drawing(
        'M54 10h102v90H54zM67 23h30M67 31h76v15H67zM67 55h24M67 63h76v13H67z',
        'M109 84h34v9h-34zM75 35v7',
        'M61 101h95V18h6v87H61z'
    ),
    '/components/input': drawing(
        'M34 36h142v38H34zM51 61l7-14 7 14m-11-5h8m10-9v14m0-6q12-11 12 0t-12 0',
        'M94 43v24m-5-24h10M89 67h10',
        'M39 75h141v5H39z'
    ),
    '/components/radio-group': drawing(
        'M47 25a10 10 0 1 0 20 0 10 10 0 1 0-20 0M47 85a10 10 0 1 0 20 0 10 10 0 1 0-20 0M82 25h76M82 55h63M82 85h72',
        'M46 55a11 11 0 1 0 22 0 11 11 0 1 0-22 0M53 55a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
        'M82 52h63v6H82z'
    ),
    '/components/select': drawing(
        'M39 12h132v26H39zM53 25h52M39 44h132v54H39zM53 56h61M53 86h45',
        'M143 22l7 7 7-7M53 71h76m13 0 5 5 10-11',
        'M44 39h130v4H44z'
    ),
    '/components/slider': drawing(
        'M28 55h35m84 0h35M29 78v6m38-6v6m38-6v6m38-6v6m38-6v6M58 30l5 5 5-5m74 0 5 5 5-5',
        'M52 55a11 11 0 1 0 22 0 11 11 0 1 0-22 0M136 55a11 11 0 1 0 22 0 11 11 0 1 0-22 0',
        'M74 51h62v8H74z'
    ),
    '/components/switch': drawing(
        'M75 30h60a25 25 0 0 1 0 50H75a25 25 0 0 1 0-50z',
        'M117 55a18 18 0 1 0 36 0 18 18 0 1 0-36 0M125 55l7 7 12-14',
        'M75 37h39q-15 18 0 36H75a18 18 0 0 1 0-36z'
    ),
    '/components/textarea': drawing(
        'M38 19h134v72H38zM52 36h102M52 50h89M52 64h55M151 85l14-14m-6 14 6-6',
        'M114 57v15m-4-15h8m-8 15h8',
        'M44 92h128V25h5v72H44z'
    ),
    '/components/area-chart': drawing(
        axes,
        'M41 72Q67 22 90 45T130 46L169 19',
        'M41 72Q67 22 90 45T130 46L169 19V90H41z'
    ),
    '/components/bar-chart': drawing(
        `${axes}M51 90V60h18v30m47 0V46h18v44`,
        'M83 90V32h18v58m47 0V16h18v74',
        'M51 60h18v30H51zM116 46h18v44h-18z'
    ),
    '/components/chart-legend': drawing(
        'M82 26h73M82 55h53M82 84h67M48 76h17v16H48z',
        'M48 26a9 9 0 1 0 18 0 9 9 0 1 0-18 0M49 55l8-9 9 9-9 9z',
        'M48 76h17v16H48z'
    ),
    '/components/line-chart': drawing(
        `${axes}M43 71l36-14 31 18 52-28`,
        'M44 56l33-25 36 20 50-35M73 31a4 4 0 1 0 8 0 4 4 0 1 0-8 0M109 51a4 4 0 1 0 8 0 4 4 0 1 0-8 0'
    ),
    '/components/pie-chart': drawing(
        'M101 17a40 40 0 1 0 40 40h-40zM101 57 72 84',
        'M110 9a40 40 0 0 1 40 40h-40z',
        'M101 57 72 84a40 40 0 0 1 29-67z'
    ),
    '/components/radar-chart': drawing(
        'M105 9l46 34-18 54H77L59 43zM105 9v48L59 43m92 0-46 14-28 40m28-40 28 40M105 33l23 17-9 27H91l-9-27z',
        'M105 21l24 29-1 39-36-13-24-30z',
        'M105 21l24 29-1 39-36-13-24-30z'
    ),
    '/components/radial-bar-chart': drawing(
        'M105 12a43 43 0 1 1-43 43M105 42a13 13 0 0 1 13 13M105 8v38',
        'M105 27a28 28 0 1 1-20 48m20-43a23 23 0 1 1-16 39',
        'M105 12a43 43 0 1 1-43 43h6a37 37 0 1 0 37-37z'
    ),
    '/components/sankey': drawing(
        'M42 29h14v53H42zM154 10h14v36h-14zM154 76h14v22h-14zM56 29c54 0 44-19 98-19M56 82c54 0 44 16 98 16',
        'M56 62c54 0 44 14 98 14M56 68c54 0 44 14 98 14',
        'M56 29c54 0 44-19 98-19v36c-54 0-44 16-98 16z'
    ),
    '/components/arc-map': drawing(
        'M30 84q75-47 150 0M47 91q58-33 116 0M64 71Q99-3 158 76',
        'M45 76Q97-49 166 76M40 76a5 5 0 1 0 10 0 5 5 0 1 0-10 0M161 76a5 5 0 1 0 10 0 5 5 0 1 0-10 0'
    ),
    '/components/cluster-map': drawing(
        `${streets}M53 58a5 5 0 1 0 10 0 5 5 0 1 0-10 0M73 37a4 4 0 1 0 8 0 4 4 0 1 0-8 0M138 72a6 6 0 1 0 12 0 6 6 0 1 0-12 0`,
        'M84 52a19 19 0 1 0 38 0 19 19 0 1 0-38 0M98 44h10l-7 8q10-2 7 6-4 5-11 1'
    ),
    '/components/map-controls': drawing(`${streets}M142 28h22v48h-22zM142 52h22`, 'M147 40h12m-6-6v12m-6 18h12'),
    '/components/map-geojson': drawing(
        'M51 34l31-19 25 13 28-9 24 18-9 32-32 24-18-10-25 8-25-19zM51 34l31 11 25-17M75 91l7-46 27 12 9 36m-9-36 26-38',
        'M82 45l25-17 28-9-26 38z',
        'M82 45l25-17 28-9-26 38z'
    ),
    '/components/map': drawing(
        'M63 55a42 42 0 1 0 84 0 42 42 0 1 0-84 0M63 55h84M105 13c-34 25-34 59 0 84 34-25 34-59 0-84M72 30q33 14 66 0M72 80q33-14 66 0',
        'M51 72q-12 19 56-10t50-28'
    ),
    '/components/marker-map': drawing(
        'M55 75l20-13m59-1 23 14M41 86h128M76 76q28 10 58 0',
        'M105 77C96 63 78 48 78 35a27 27 0 0 1 54 0c0 13-18 28-27 42zM95 35a10 10 0 1 0 20 0 10 10 0 1 0-20 0',
        'M79 85l11-9 15 3-6 6z'
    ),
    '/components/route-map': drawing(
        streets,
        'M54 73h45V42h27l26-13M44 73a5 5 0 1 0 10 0 5 5 0 1 0-10 0M152 28a5 5 0 1 0 10 0 5 5 0 1 0-10 0'
    ),
    '/components/street-map': drawing(
        `${streets}M37 55l66-37M45 92l24-14 5 14M92 47l25 45M159 18l-38 74`,
        'M37 28l72 39 28-49M109 67l-9 25',
        'M43 59l30-17 7 12-37 19z'
    )
};

function drawing(outline, accent, hatch) {
    return (
        <>
            {hatch && <Hatch d={hatch} />}
            <Stroke d={outline} />
            <Stroke color="accent" d={accent} />
        </>
    );
}

export function ViewSketch({ url }) {
    return (
        <Sketch viewBox="0 0 210 110" aria-hidden className="h-28 w-full">
            {drawings[url]}
        </Sketch>
    );
}
