import { usePage } from '@inertiajs/react';

import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage<{ name: string }>().props;

    return (
        <>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-visible">
                <AppLogoIcon className="max-h-full max-w-full object-contain" />
            </div>
            <div className="ml-1.5 grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-bold tracking-tight text-foreground">
                    {name || 'GO FEAT'}
                </span>
                <span className="truncate text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
                    PERTAMC
                </span>
            </div>
        </>
    );
}
