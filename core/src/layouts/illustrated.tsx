import type { ReactNode } from 'react';

export function IllustratedLayout({ children, illustration }: { children: ReactNode; illustration: ReactNode }) {
    return (
        <div className="@container grid min-h-full">
            <div className="grid grid-cols-1 items-center @2xl:grid-cols-2">
                <div className="min-w-0 p-6">{children}</div>
                <div className="flex h-full items-center justify-center bg-radial-[at_50%_25%] from-[#1c1c1d] to-[#0e0e0f] p-6">
                    <div className="aspect-40/23 w-full max-w-80">{illustration}</div>
                </div>
            </div>
        </div>
    );
}
