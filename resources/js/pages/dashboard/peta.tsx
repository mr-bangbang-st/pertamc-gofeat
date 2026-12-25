import PetaSebaran, { LokasiItem } from '@/components/peta-sebaran';
import { Head } from '@inertiajs/react';

export default function DashboardPeta({ lokasis }: { lokasis: LokasiItem[] }) {
    return (
        <>
            <Head title="Peta Sebaran Proyek" />

            <div className="p-4 md:p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold">Peta Sebaran Lokasi Proyek</h1>
                    <span className="text-sm text-muted-foreground">
                        Total Titik: <strong>{lokasis.length}</strong> Lokasi
                    </span>
                </div>

                <PetaSebaran lokasis={lokasis} />
            </div>
        </>
    );
}
