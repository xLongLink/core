import { DocsLayout, GuideCard, GuideCards, Hero, InstallCommand, Landing } from '@xlonglink/core/docs';
import { amber } from '@xlonglink/core/brand';
import { paper } from '@xlonglink/core/ink';
import { Hatch, Sketch, Stroke } from '@xlonglink/core/brand/drawing';

export function LandingPage(layout) {
    return (
        <DocsLayout {...layout}>
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-1"
                style={{
                    backgroundImage: `radial-gradient(ellipse at 75% 30%, color-mix(in srgb, var(--primary) 15%, transparent), transparent 50%),
                    radial-gradient(ellipse at 8% 80%, color-mix(in srgb, var(--primary) 10%, transparent), transparent 45%)`
                }}
            />
            {/* Adapted from xLongLink/vitetheme's Contours.vue (Apache-2.0). */}
            <svg
                className="pointer-events-none absolute inset-0 -z-1 size-full stroke-(--primary)
                    [mask-image:radial-gradient(ellipse_34%_28%_at_30%_30%,#0001,black)]
                    max-[641px]:opacity-45"
                viewBox="0 0 1536 900"
                preserveAspectRatio="none"
                aria-hidden
                fill="none"
            >
                <path
                    opacity=".22"
                    d="M-20 364C320 689 570 645 875 341S1170 53 1560 244
                    M-20 376C320 697 570 632 875 346S1170 46 1560 256
                    M-20 392C320 708 570 613 875 354S1170 36 1560 272
                    M-20 403C320 715 570 601 875 359S1170 31 1560 283
                    M-20 417C320 725 570 586 875 365S1170 23 1560 297
                    M-20 433C320 735 570 568 875 372S1170 14 1560 313
                    M-20 443C320 742 570 557 875 376S1170 8 1560 323
                    M-20 459C320 752 570 539 875 383S1170 0 1560 339
                    M-20 473C320 762 570 524 875 389S1170 -8 1560 353
                    M-20 483C320 769 570 512 875 394S1170 -14 1560 363
                    M-20 500C320 780 570 493 875 402S1170 -23 1560 380
                    M-20 512C320 788 570 480 875 407S1170 -30 1560 392
                    M-20 524C320 796 570 467 875 412S1170 -37 1560 404
                    M-20 541C320 807 570 448 875 420S1170 -46 1560 421
                    M-20 551C320 814 570 436 875 425S1170 -52 1560 431
                    M-20 565C320 824 570 421 875 431S1170 -60 1560 445
                    M-20 581C320 834 570 403 875 438S1170 -69 1560 461
                    M-20 591C320 841 570 392 875 442S1170 -74 1560 471
                    M-20 607C320 851 570 374 875 449S1170 -83 1560 487
                    M-20 621C320 861 570 359 875 455S1170 -91 1560 501
                    M-20 632C320 868 570 347 875 460S1170 -96 1560 512
                    M-20 648C320 879 570 328 875 468S1170 -106 1560 528
                    M-20 661C320 887 570 315 875 473S1170 -113 1560 541
                    M-20 672C320 895 570 302 875 478S1170 -119 1560 552"
                />
            </svg>
            <Landing>
                <Hero>
                    <h1>
                        LongLink{' '}
                        <span className="align-top font-(family-name:--longlink-handwriting) text-[1.18em] leading-[.9] font-bold tracking-tight">
                            Core
                        </span>
                    </h1>
                    <InstallCommand>bun add @xlonglink/core</InstallCommand>
                </Hero>
                <GuideCards>
                    <GuideCard href="getting-started">
                        <Sketch
                            viewBox="0 0 264 152"
                            aria-hidden="true"
                            overlay={
                                <>
                                    <text x="153" y="29">
                                        main.jsx
                                    </text>
                                    <text x="153" y="55">
                                        src/
                                    </text>
                                    <text x="153" y="81">
                                        style.css
                                    </text>
                                    <text x="153" y="107">
                                        index.html
                                    </text>
                                    <text x="153" y="133">
                                        package.json
                                    </text>
                                </>
                            }
                        >
                            <Stroke d="M15 62V45h31l8 8h50v55H15zM21 60l6-24 50 4-1 16M13 62l87-3 7 48-88 2z" />
                            <Hatch d="M18 61l9-25-1 24zm60-8h24v6H76zM19 109h88l-5 4H22z" />
                            <Stroke color="accent" d="M47 74 35 84l12 9m24-20 12 9-12 10m-7-22-10 27" />
                            <Stroke d="M113 83h15M130 24l-2 104m1-103h16m-16 26h16m-16 26h16m-16 25h16m-16 26h16" />
                        </Sketch>
                        <strong>Getting started</strong>
                    </GuideCard>
                    <GuideCard href="docs">
                        <Sketch viewBox="0 0 264 152" aria-hidden="true">
                            <Hatch d="M52 30l102-9 9 108-103 9z" />
                            <Stroke fill={paper} d="M61 18h82l24 24v87H61z" />
                            <Stroke d="M143 18v24h24M78 81h70M78 94h58M78 107h42M76 46h52m-52 12h52M92 36l-8 32m30-32-8 32" />
                            <g transform="rotate(5 177 92)">
                                <Stroke fill={paper} d="M126 70h103v54H126z" />
                                <Stroke color="accent" d="M141 109V85l14 14 14-14v24m26-24v24m-11-11 11 11 11-11" />
                            </g>
                        </Sketch>
                        <strong>Docs</strong>
                    </GuideCard>
                    <GuideCard href="brand">
                        <Sketch
                            viewBox="0 0 264 152"
                            aria-hidden="true"
                            overlay={
                                <text x="177" y="72">
                                    {amber}
                                </text>
                            }
                        >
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
                                <Stroke
                                    color="accent"
                                    d="M74 17h25v23H74zM75 34l17-17m-12 23 19-19m-11 19 11-11M74 25l9-8"
                                />
                            </g>
                            <Stroke fill={paper} d="M67 98l146-7 2 39-146 5z" />
                            <Stroke d="M116 96v37m48-39 2 37" />
                            <circle cx="87" cy="117" r="6" />
                            <Hatch d="M117 97l47-3 2 37-50 2z" />
                        </Sketch>
                        <strong>Brand</strong>
                    </GuideCard>
                </GuideCards>
            </Landing>
        </DocsLayout>
    );
}
