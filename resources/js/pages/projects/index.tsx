import { useState } from 'react';
import { Head } from '@inertiajs/react';
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    flexRender,
    type ColumnDef,
    type SortingState,
} from '@tanstack/react-table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, Search } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

interface Project {
    asset_id: string | number;
    jenis: string | null;
    io_no: string | null;
    nama_project: string | null;
    pemberi_tugas: string | null;
    no_kontrak: string | null;
    nilai_kontrak: number | string | null;
    tgl_mulai: string | null;
    tgl_selesai: string | null;
    nama_pm: string | null;
    project_status: number | string | null;
    catatan: string | null;
}

interface Props {
    projects: Project[];
}

const statusMap: Record<number | string, { label: string; className: string }> = {
    1: {
        label: 'STARTED YET',
        className: 'bg-slate-100 text-slate-700 border-slate-300',
    },
    2: {
        label: 'ON GOING',
        className: 'bg-blue-100 text-blue-700 border-blue-300',
    },
    3: {
        label: 'FINISHED',
        className: 'bg-emerald-100 text-emerald-700 border-emerald-300',
    },
    4: {
        label: 'CLOSED',
        className: 'bg-zinc-200 text-zinc-800 border-zinc-400',
    },
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Project',
        href: '/projects',
    },
];

export default function ProjectsIndex({ projects }: Props) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    const columns: ColumnDef<Project>[] = [
        {
            accessorKey: 'jenis',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Fungsi
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('jenis') || '-',
        },
        {
            accessorKey: 'io_no',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    IO No
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => (
                <span className="font-medium whitespace-nowrap">
                    {row.getValue('io_no') || '-'}
                </span>
            ),
        },
        {
            accessorKey: 'nama_project',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Nama Pekerjaan
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('nama_project') || '-',
        },
        {
            accessorKey: 'pemberi_tugas',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Pemberi Tugas
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('pemberi_tugas') || '-',
        },
          {
            accessorKey: 'no_kontrak',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    No Kontrak
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('no_kontrak') || '-',
        },
         {
            accessorKey: 'nilai_kontrak',
            header: ({ column }) => (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                        className="-mr-4"
                    >
                        Nilai Kontrak
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            ),
            cell: ({ row }) => {
                const rawValue = row.getValue('nilai_kontrak');
                if (rawValue === null || rawValue === undefined || rawValue === '') {
                    return <div className="text-right">-</div>;
                }

                const numericValue = Number(rawValue);
                const formatted = isNaN(numericValue)
                    ? String(rawValue)
                    : new Intl.NumberFormat('id-ID').format(numericValue);

                return (
                    <div className="text-right font-medium tabular-nums whitespace-nowrap">
                        {formatted}
                    </div>
                );
            },
        },

          {
            accessorKey: 'tgl_mulai',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Tgl Mulai
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('tgl_mulai') || '-',
        },
          {
            accessorKey: 'tgl_selesai',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Tgl Akhir 
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('tgl_selesai') || '-',
        },
          {
            accessorKey: 'nama_pm',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    PM
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('nama_pm') || '-',
        },
          {
            accessorKey: 'project_status',
            accessorFn: (row) => statusMap[row.project_status ?? '']?.label ?? String(row.project_status ?? ''),
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Status
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => {
                const rawStatus = row.original.project_status;
                const statusInfo = rawStatus !== null && rawStatus !== undefined ? statusMap[rawStatus] : null;

                if (!statusInfo) {
                    return <span>{rawStatus || '-'}</span>;
                }

                return (
                    <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${statusInfo.className}`}
                    >
                        {statusInfo.label}
                    </span>
                );
            },
        },
          {
            accessorKey: 'catatan',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Catatan 
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('catatan') || '-',
        },
          
    ];

    const table = useReactTable({
    data: projects,
    columns,
    state: {
        sorting,
        globalFilter,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    // Tambahkan fungsi ini agar pencarian mencakup SEMUA kolom yang tampil
    globalFilterFn: (row, _columnId, filterValue) => {
        const search = String(filterValue).toLowerCase().trim();
        if (!search) return true;

        const project = row.original;
        const statusText =
            project.project_status !== null && project.project_status !== undefined
                ? statusMap[project.project_status]?.label ?? ''
                : '';

        // Gabungkan semua nilai kolom yang ingin dicari
        const searchableValues = [
            project.jenis,
            project.io_no,
            project.nama_project,
            project.pemberi_tugas,
            project.no_kontrak,
            project.nilai_kontrak,
            project.tgl_mulai,
            project.tgl_selesai,
            project.nama_pm,
            statusText,
            project.catatan
            // Tambahkan kolom lain di sini jika ada kolom baru
        ];

        return searchableValues.some((val) =>
            String(val ?? '')
                .toLowerCase()
                .includes(search)
        );
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
});


    return (
        <>
            <Head title="Daftar Project" />

            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Daftar Project</h1>
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {table.getFilteredRowModel().rows.length} data pekerjaan
                        </p>
                    </div>

                    <div className="relative w-full sm:w-80">
                        <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Cari Fungsi, IO No, Pekerjaan..."
                            value={globalFilter ?? ''}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            className="pl-8"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => (
                                        <th key={header.id} className="px-4 py-3 font-medium">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                      header.column.columnDef.header,
                                                      header.getContext()
                                                  )}
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody className="divide-y">
                            {table.getRowModel().rows.length > 0 ? (
                                table.getRowModel().rows.map((row) => (
                                    <tr key={row.id} className="hover:bg-muted/50">
                                        {row.getVisibleCells().map((cell) => (
                                            <td key={cell.id} className="px-4 py-3 align-top">
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="px-4 py-8 text-center text-muted-foreground"
                                    >
                                        Data project tidak ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                        Halaman {table.getState().pagination.pageIndex + 1} dari{' '}
                        {table.getPageCount() || 1}
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                        >
                            Sebelumnya
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                        >
                            Berikutnya
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );
}

ProjectsIndex.layout = {
    breadcrumbs,
};
