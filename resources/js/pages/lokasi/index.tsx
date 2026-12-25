import { Head, router, useForm } from '@inertiajs/react';
import { FormEvent, useState } from 'react';

interface LokasiItem {
    id: number;
    nama_lokasi: string;
    latitude: number;
    longitude: number;
}

export default function LokasiIndex({ lokasis }: { lokasis: LokasiItem[] }) {
    const [editingId, setEditingId] = useState<number | null>(null);
    const { data, setData, post, processing, reset, errors } = useForm({ nama_lokasi: '', koordinat: '' });
    const editForm = useForm({ nama_lokasi: '', koordinat: '' });

    const handleAdd = (e: FormEvent) => {
        e.preventDefault();
        post('/lokasi', { onSuccess: () => reset() });
    };

    const startEdit = (item: LokasiItem) => {
        setEditingId(item.id);
        editForm.setData({ nama_lokasi: item.nama_lokasi, koordinat: `${item.latitude}, ${item.longitude}` });
    };

    const handleUpdate = (e: FormEvent, id: number) => {
        e.preventDefault();
        editForm.put(`/lokasi/${id}`, { onSuccess: () => setEditingId(null) });
    };

    const handleDelete = (id: number) => {
        if (confirm('Yakin ingin menghapus lokasi proyek ini?')) router.delete(`/lokasi/${id}`);
    };

    return (
        <>
            <Head title="Data Lokasi Proyek" />
            <div className="p-6 max-w-5xl mx-auto space-y-6">
                <h1 className="text-2xl font-bold">Data Lokasi Proyek</h1>

                {/* Form Input Copy-Paste dari Google Maps */}
                <form onSubmit={handleAdd} className="p-4 border rounded-lg bg-white dark:bg-neutral-900 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Nama Lokasi</label>
                            <input
                                type="text"
                                value={data.nama_lokasi}
                                onChange={(e) => setData('nama_lokasi', e.target.value)}
                                placeholder=""
                                className="w-full border rounded-md px-3 py-2 text-sm dark:bg-neutral-800"
                            />
                            {errors.nama_lokasi && <p className="text-red-500 text-xs mt-1">{errors.nama_lokasi}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Koordinat (Lat, Lng)</label>
                            <input
                                type="text"
                                value={data.koordinat}
                                onChange={(e) => setData('koordinat', e.target.value)}
                                placeholder="Paste koordinat dari Google Maps, misal: -6.2088, 106.8456"
                                className="w-full border rounded-md px-3 py-2 text-sm dark:bg-neutral-800"
                            />
                            {errors.koordinat && <p className="text-red-500 text-xs mt-1">{errors.koordinat}</p>}
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        {processing ? 'Menyimpan...' : 'Tambah Lokasi'}
                    </button>
                </form>

                {/* Tabel Data Lokasi */}
                <div className="border rounded-lg overflow-hidden bg-white dark:bg-neutral-900">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 dark:bg-neutral-800 border-b">
                            <tr>
                                <th className="px-4 py-3 w-16">ID</th>
                                <th className="px-4 py-3">Nama Lokasi</th>
                                <th className="px-4 py-3">Latitude</th>
                                <th className="px-4 py-3">Longitude</th>
                                <th className="px-4 py-3 w-40 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {lokasis.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                                        Belum ada data lokasi proyek.
                                    </td>
                                </tr>
                            ) : (
                                lokasis.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-4 py-3">{item.id}</td>
                                        <td className="px-4 py-3">
                                            {editingId === item.id ? (
                                                <input
                                                    type="text"
                                                    value={editForm.data.nama_lokasi}
                                                    onChange={(e) => editForm.setData('nama_lokasi', e.target.value)}
                                                    className="w-full border rounded px-2 py-1 dark:bg-neutral-800"
                                                />
                                            ) : (
                                                item.nama_lokasi
                                            )}
                                        </td>
                                        {editingId === item.id ? (
                                            <td colSpan={2} className="px-4 py-3">
                                                <input
                                                    type="text"
                                                    value={editForm.data.koordinat}
                                                    onChange={(e) => editForm.setData('koordinat', e.target.value)}
                                                    className="w-full border rounded px-2 py-1 dark:bg-neutral-800"
                                                />
                                                {editForm.errors.koordinat && (
                                                    <p className="text-red-500 text-xs mt-1">{editForm.errors.koordinat}</p>
                                                )}
                                            </td>
                                        ) : (
                                            <>
                                                <td className="px-4 py-3 font-mono text-xs">{item.latitude}</td>
                                                <td className="px-4 py-3 font-mono text-xs">{item.longitude}</td>
                                            </>
                                        )}
                                        <td className="px-4 py-3 text-center space-x-2">
                                            {editingId === item.id ? (
                                                <>
                                                    <button type="button" onClick={(e) => handleUpdate(e, item.id)} disabled={editForm.processing} className="text-green-600 hover:underline font-medium">Simpan</button>
                                                    <button type="button" onClick={() => setEditingId(null)} className="text-gray-500 hover:underline">Batal</button>
                                                </>
                                            ) : (
                                                <>
                                                    <button type="button" onClick={() => startEdit(item)} className="text-blue-600 hover:underline font-medium">Edit</button>
                                                    <button type="button" onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline font-medium">Hapus</button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
