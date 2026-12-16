import { amber } from '@xlonglink/brand/colors';
import { Hatch, Sketch, Stroke } from '@xlonglink/brand/react';

const paper = 'light-dark(#fafafa, #191919)';
const drawings = {
    book: <>
        <Stroke d="M15 62V45h31l8 8h50v55H15zM21 60l6-24 50 4-1 16M13 62l87-3 7 48-88 2z" />
        <Hatch d="M18 61l9-25-1 24zm60-8h24v6H76zM19 109h88l-5 4H22z" />
        <Stroke color="amber" d="M47 74 35 84l12 9m24-20 12 9-12 10m-7-22-10 27" />
        <Stroke d="M113 83h15M130 24l-2 104m1-103h16m-16 26h16m-16 26h16m-16 25h16m-16 26h16" />
    </>,
    palette: <>
        <g transform="rotate(-30 86 118)">
            <Stroke d="M66 133V18h41v115zM66 55h41M66 91h41" />
            <Hatch d="M66 18h41v37H66zM66 91h41v42H66z" />
        </g>
        <g transform="rotate(5 86 118)">
            <Stroke fill={paper} d="M66 133V14h41v119z" />
            <Stroke d="M66 52h41M66 87h41" />
            <Hatch d="M66 52h41v35H66z" />
        </g>
        <g transform="rotate(43 86 118)">
            <Stroke fill={paper} d="M66 133V8h41v125z" />
            <Stroke d="M66 48h41M66 85h41" />
            <Stroke color="amber" d="M74 17h25v23H74zM75 34l17-17m-12 23 19-19m-11 19 11-11M74 25l9-8" />
        </g>
        <Stroke fill={paper} d="M67 98l146-7 2 39-146 5z" />
        <Stroke d="M116 96v37m48-39 2 37" /><circle cx="87" cy="117" r="6" />
        <Hatch d="M117 97l47-3 2 37-50 2z" />
    </>,
    file: <>
        <Hatch d="M52 30l102-9 9 108-103 9z" />
        <Stroke fill={paper} d="M61 18h82l24 24v87H61z" />
        <Stroke d="M143 18v24h24M78 81h70M78 94h58M78 107h42M76 46h52m-52 12h52M92 36l-8 32m30-32-8 32" />
        <g transform="rotate(5 177 92)">
            <Stroke fill={paper} d="M126 70h103v54H126z" />
            <Stroke color="amber" d="M141 109V85l14 14 14-14v24m26-24v24m-11-11 11 11 11-11" />
        </g>
    </>
};

export function Illustration({ name }: { name: keyof typeof drawings }) {
    const overlay = <>
        {name === 'book' && ['main.tsx', 'content/', 'style.css', 'index.html', 'package.json'].map((file, i) =>
            <text key={file} x="153" y={29 + i * 26}>{file}</text>)}
        {name === 'palette' && <text x="177" y="72">{amber}</text>}
    </>;
    return <Sketch className="ll-art" viewBox="0 0 264 152" aria-hidden="true" overlay={overlay}>
        {drawings[name]}
    </Sketch>;
}
