import { useMemo, useRef, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import {
    useReactTable,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    flexRender,
    type ColumnDef,
    type ColumnFiltersState,
    type SortingState,
} from '@tanstack/react-table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, Search, Pencil, Check, X } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

interface Rkap {
    id: string | number;
    fungsi: string | null;
    tahun: string | null;
    bulan: string | null;
    jumlah: number | string | null;
    epc_value?: number | string | null;
    om_value?: number | string | null;
    ps_value?: number | string | null;
    cmps_value?: number | string | null;
}

interface Props {
    rkaps: Rkap[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rkap',
        href: '/rkaps',
    },
];

const formatCurrencyCell = (rawValue: unknown) => {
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
};

// Mengubah angka mentah menjadi format ribuan (contoh: "1500000" -> "1.500.000")
const formatThousands = (val: string | number | null | undefined) => {
    if (val === null || val === undefined || val === '') return '';
    const digits = String(val).replace(/\D/g, '');
    if (!digits) return '';
    return new Intl.NumberFormat('id-ID').format(Number(digits));
};

// Menghapus titik pemisah ribuan kembali ke angka murni (contoh: "1.500.000" -> "1500000")
const parseThousands = (val: string) => {
    return val.replace(/\D/g, '');
};


export default function RkapsIndex({ rkaps }: Props) {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');
    //const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>(() => {
        const years = rkaps
            .map((item) => item.tahun)
            .filter((tahun): tahun is string => Boolean(tahun))
            .sort((a, b) => Number(b) - Number(a));

        return years.length > 0 ? [{ id: 'tahun', value: years[0] }] : [];
    });
    
    /// edit data
    const [editingKey, setEditingKey] = useState<string | null>(null);

    const { data, setData, put, processing, reset } = useForm({
        tahun: '',
        bulan: '',
        epc_value: '',
        om_value: '',
        ps_value: '',
        cmps_value: '',
    });

     const dataRef = useRef(data);
    dataRef.current = data;

    const handleEdit = (row: Rkap) => {
        const key = `${row.tahun}-${row.bulan}`;
        setEditingKey(key);
        setData({
            tahun: String(row.tahun ?? ''),
            bulan: String(row.bulan ?? ''),
            epc_value: row.epc_value !== null && row.epc_value !== undefined ? String(row.epc_value) : '0',
            om_value: row.om_value !== null && row.om_value !== undefined ? String(row.om_value) : '0',
            ps_value: row.ps_value !== null && row.ps_value !== undefined ? String(row.ps_value) : '0',
            cmps_value: row.cmps_value !== null && row.cmps_value !== undefined ? String(row.cmps_value) : '0',
        });
    };

    const handleCancel = () => {
        setEditingKey(null);
        reset();
    };

    const handleNumberChange = (
        field: 'epc_value' | 'om_value' | 'ps_value' | 'cmps_value',
        inputEl: HTMLInputElement
    ) => {
        const rawDigits = parseThousands(inputEl.value);
        inputEl.value = formatThousands(rawDigits);
        setData(field, rawDigits);
    };


    const handleSave = () => {
        put('/rkaps/update-period', {
            preserveScroll: true,
            onSuccess: () => {
                setEditingKey(null);
            },
        });
    };
    ////

    const availableYears = useMemo(() => {
        const years = rkaps
            .map((item) => item.tahun)
            .filter((tahun): tahun is string => Boolean(tahun));
        return Array.from(new Set(years)).sort((a, b) => Number(b) - Number(a));
    }, [rkaps]);

     const columns = useMemo<ColumnDef<Rkap>[]>(() => [
        {
            accessorKey: 'tahun',
            filterFn: 'equalsString',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Tahun
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => (
                <span className="font-medium whitespace-nowrap">
                    {row.getValue('tahun') || '-'}
                </span>
            ),
        },
        {
            accessorKey: 'bulan',
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    className="-ml-4"
                >
                    Bulan
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => row.getValue('bulan') || '-',
        },
        {
            accessorKey: 'epc_value',
            header: ({ column }) => (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                        className="-mr-4"
                    >
                        EPC
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            ),
            cell: ({ row }) => {
                const rowKey = `${row.original.tahun}-${row.original.bulan}`;
                if (editingKey === rowKey) {
                    return (
                        <Input
                            type="text"
                            inputMode="numeric"
                            defaultValue={formatThousands(dataRef.current.epc_value)}
                            onChange={(e) => handleNumberChange('epc_value', e.target)}
                            className="h-8 w-full text-right tabular-nums"
                        />
                    );
                }
                return formatCurrencyCell(row.getValue('epc_value')); // sesuaikan nama field-nya
            },
        },
        {
            accessorKey: 'om_value',
            header: ({ column }) => (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                        className="-mr-4"
                    >
                        OM
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            ),
            cell: ({ row }) => {
                const rowKey = `${row.original.tahun}-${row.original.bulan}`;
                if (editingKey === rowKey) {
                    return (
                        <Input
                            type="text"
                            inputMode="numeric"
                            defaultValue={formatThousands(dataRef.current.om_value)}
                            onChange={(e) => handleNumberChange('om_value', e.target)}
                            className="h-8 w-full text-right tabular-nums"
                        />
                    );
                }
                return formatCurrencyCell(row.getValue('om_value')); // sesuaikan nama field-nya
            },
        },
        {
            accessorKey: 'ps_value',
            header: ({ column }) => (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                        className="-mr-4"
                    >
                        PS
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            ),
            cell: ({ row }) => {
                const rowKey = `${row.original.tahun}-${row.original.bulan}`;
                if (editingKey === rowKey) {
                    return (
                        <Input
                            type="text"
                            inputMode="numeric"
                            defaultValue={formatThousands(dataRef.current.ps_value)}
                            onChange={(e) => handleNumberChange('ps_value', e.target)}
                            className="h-8 w-full text-right tabular-nums"
                        />
                    );
                }
                return formatCurrencyCell(row.getValue('ps_value')); // sesuaikan nama field-nya
            },
        },
        {
            accessorKey: 'cmps_value',
            header: ({ column }) => (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                        className="-mr-4"
                    >
                        CMPS
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            ),
            cell: ({ row }) => {
                const rowKey = `${row.original.tahun}-${row.original.bulan}`;
                if (editingKey === rowKey) {
                    return (
                        <Input
                            type="text"
                            inputMode="numeric"
                            defaultValue={formatThousands(dataRef.current.cmps_value)}
                            onChange={(e) => handleNumberChange('cmps_value', e.target)}
                            className="h-8 w-full text-right tabular-nums"
                        />
                    );
                }
                return formatCurrencyCell(row.getValue('cmps_value')); // sesuaikan nama field-nya
            },
        },
        {
            id: 'total_bulan',
            accessorFn: (row) =>
                (Number(row.epc_value) || 0) +
                (Number(row.om_value) || 0) +
                (Number(row.ps_value) || 0) +
                (Number(row.cmps_value) || 0),
            header: ({ column }) => (
                <div className="text-right">
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                        className="-mr-4 font-bold"
                    >
                        Total
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            ),
            cell: ({ row }) => {
                const total = Number(row.getValue('total_bulan')) || 0;
                return (
                    <div className="text-right font-semibold tabular-nums whitespace-nowrap">
                        {new Intl.NumberFormat('id-ID').format(total)}
                    </div>
                );
            },
        },

        {
          id: 'aksi',
          header: () => <div className="text-center">Aksi</div>,
          cell: ({ row }) => {
              const rowKey = `${row.original.tahun}-${row.original.bulan}`;
              const isEditing = editingKey === rowKey;

              if (isEditing) {
                  return (
                      <div className="flex items-center justify-center gap-1">
                          <Button
                              size="icon"
                              variant="ghost"
                              onClick={handleSave}
                              disabled={processing}
                              className="h-8 w-8 text-green-600 hover:bg-green-50 hover:text-green-700"
                              title="Simpan"
                          >
                              <Check className="h-4 w-4" />
                          </Button>
                          <Button
                              size="icon"
                              variant="ghost"
                              onClick={handleCancel}
                              disabled={processing}
                              className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700"
                              title="Batal"
                          >
                              <X className="h-4 w-4" />
                          </Button>
                      </div>
                  );
              }

              return (
                  <div className="flex items-center justify-center">
                      <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleEdit(row.original)}
                          className="h-8 w-8"
                          title="Edit Nilai"
                      >
                          <Pencil className="h-4 w-4" />
                      </Button>
                  </div>
              );
          },
        },
    ], [editingKey, processing]);

    const table = useReactTable({
        data: rkaps,
        columns,
        initialState: {
            pagination: {
                pageSize: 12,
            },
        },
        state: {
            sorting,
            globalFilter,
            columnFilters,
        },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onColumnFiltersChange: setColumnFilters,
        globalFilterFn: (row, _columnId, filterValue) => {
            const search = String(filterValue).toLowerCase().trim();
            if (!search) return true;

            const rkap = row.original;
            const searchableValues = [rkap.bulan, rkap.tahun];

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

    const selectedYear = (table.getColumn('tahun')?.getFilterValue() as string) ?? '';

    const filteredRows = table.getFilteredRowModel().rows;
    const totals = useMemo(() => {
        return filteredRows.reduce(
            (acc, row) => {
                const epc = Number(row.original.epc_value) || 0;
                const om = Number(row.original.om_value) || 0;
                const ps = Number(row.original.ps_value) || 0;
                const cmps = Number(row.original.cmps_value) || 0;

                acc.epc += epc;
                acc.om += om;
                acc.ps += ps;
                acc.cmps += cmps;
                acc.grandTotal += epc + om + ps + cmps;
                return acc;
            },
            { epc: 0, om: 0, ps: 0, cmps: 0, grandTotal: 0 }
        );
    }, [filteredRows]);

    const formatNumber = (val: number) => new Intl.NumberFormat('id-ID').format(val);

        return (
        <>
            <Head title="Data RKAP" />

            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Data RKAP</h1>
                        <p className="text-sm text-muted-foreground">
                            Menampilkan {filteredRows.length} data
                        </p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                        <select
                            value={selectedYear}
                            onChange={(e) =>
                                table.getColumn('tahun')?.setFilterValue(e.target.value || undefined)
                            }
                            className="h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                        >
                           
                            {availableYears.map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>

                       {/*  <div className="relative w-full sm:w-72">
                            <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari Bulan, Tahun..."
                                value={globalFilter ?? ''}
                                onChange={(e) => setGlobalFilter(e.target.value)}
                                className="pl-8"
                            />
                        </div> */}
                    </div>
                </div>

                <div className="overflow-x-auto rounded-md border">
                    <table className="w-full text-left text-sm">
                                               <thead className="border-b bg-muted/50 text-xs uppercase text-muted-foreground">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <tr key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => {
                                        // Atur lebar masing-masing kolom berdasarkan ID kolom
                                        const colWidthClass =
                                            header.id === 'tahun'
                                                ? 'w-10' // Lebar kolom Tahun diperkecil
                                                : header.id === 'bulan'
                                                  ? 'w-10' // Lebar kolom Bulan diperkecil
                                                  : ['epc_value', 'om_value', 'ps_value', 'cmps_value'].includes(header.id)
                                                    ? 'w-44 min-w-[175px]' // 4 kolom nilai dibuat sama lebar
                                                    : header.id === 'aksi'
                                                      ? 'w-24' // Lebar kolom Aksi secukupnya
                                                      : 'w-44'; // Lebar kolom Total

                                        return (
                                            <th
                                                key={header.id}
                                                className={`px-3 py-3 font-medium ${colWidthClass}`}
                                            >
                                                {header.isPlaceholder
                                                    ? null
                                                    : flexRender(
                                                          header.column.columnDef.header,
                                                          header.getContext()
                                                      )}
                                            </th>
                                        );
                                    })}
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
                                        Data RKAP tidak ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                        {filteredRows.length > 0 && (
                            <tfoot className="border-t-2 bg-muted/50 font-bold">
                                <tr>
                                    <td colSpan={2} className="px-4 py-3 text-left">
                                        Total
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                                        {formatNumber(totals.epc)}
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                                        {formatNumber(totals.om)}
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                                        {formatNumber(totals.ps)}
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                                        {formatNumber(totals.cmps)}
                                    </td>
                                    <td className="px-4 py-3 text-right tabular-nums whitespace-nowrap">
                                        {formatNumber(totals.grandTotal)}
                                    </td>
                                </tr>
                            </tfoot>
                        )}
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

RkapsIndex.layout = {
    breadcrumbs,
};
