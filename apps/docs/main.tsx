import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { Documentation, createPages, type DocumentModule } from '@longlink/docs';
import * as colors from '@longlink/brand/colors';
import logo from '@longlink/brand/assets/longlink-logo-dark.svg';
import '@longlink/docs/styles.css';
import './style.css';

const files = import.meta.glob<DocumentModule>('./**/*.{md,mdx}', { eager: true, base: './content' });
const pages = createPages(files, '/');
const Diagram = lazy(() => import('./Mermaid'));
const editUrl = import.meta.env.VITE_DOCS_EDIT_URL;
const editPage = editUrl
    ? (source: string) => `${editUrl.replace(/\/$/, '')}/${source}`
    : import.meta.env.DEV
        ? (source: string) => () => fetch(`/__open-in-editor?file=${encodeURIComponent(`content/${source}`)}`)
        : undefined;

function Mermaid({ chart }: { chart: string }) {
    return <Suspense fallback={<p>Loading diagram…</p>}><Diagram key={chart} chart={chart} /></Suspense>;
}

function Palette() {
    return <table>
        <thead><tr><th>Color</th><th>Hex</th></tr></thead>
        <tbody>{Object.entries(colors).map(([name, color]) =>
            <tr key={name}><td><span className="swatch" style={{ background: color }} />{name}</td><td>{color}</td></tr>
        )}</tbody>
    </table>;
}

createRoot(document.getElementById('root')!).render(
    <Documentation pages={pages} pathname={location.pathname} components={{ Palette, Mermaid }}
        homeTitle={<>LongLink <span className="core-title">Core</span></>}
        logo={<img src={logo} alt="" />} github="https://github.com/xLongLink" editPage={editPage} />
);
