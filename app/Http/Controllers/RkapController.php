<?php

namespace App\Http\Controllers;

use App\Models\RkapView;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class RkapController extends Controller
{
    public function index(): Response
    {
        $rkaps = DB::table('master.rkap')
            ->selectRaw('
                tahun,
                bulan,
                COALESCE(SUM(jumlah) FILTER (WHERE fungsi = 1), 0) AS epc_value,
                COALESCE(SUM(jumlah) FILTER (WHERE fungsi = 2), 0) AS om_value,
                COALESCE(SUM(jumlah) FILTER (WHERE fungsi = 3), 0) AS ps_value,
                COALESCE(SUM(jumlah) FILTER (WHERE fungsi = 4), 0) AS cmps_value,
                COALESCE(SUM(jumlah), 0) AS total
            ')
            ->where('row_status', 'ACTIVE')
            ->groupBy('tahun', 'bulan')
            ->orderBy('tahun', 'desc')
            ->orderBy('bulan', 'asc')
            ->get();

        return Inertia::render('rkaps/index', [
            'rkaps' => $rkaps,
        ]);
    }

    public function updateByPeriod(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'tahun' => ['required', 'numeric'],
            'bulan' => ['required', 'string'],
            'epc_value' => ['nullable', 'numeric'],
            'om_value' => ['nullable', 'numeric'],
            'ps_value' => ['nullable', 'numeric'],
            'cmps_value' => ['nullable', 'numeric'],
        ]);

        $fungsiMapping = [
            1 => $validated['epc_value'] ?? 0,
            2 => $validated['om_value'] ?? 0,
            3 => $validated['ps_value'] ?? 0,
            4 => $validated['cmps_value'] ?? 0,
        ];

        DB::transaction(function () use ($validated, $fungsiMapping) {
            foreach ($fungsiMapping as $kodeFungsi => $nilaiJumlah) {
                $existing = DB::table('master.rkap')
                    ->where('tahun', $validated['tahun'])
                    ->where('bulan', $validated['bulan'])
                    ->where('fungsi', $kodeFungsi)
                    ->where('row_status', 'ACTIVE')
                    ->first();

                if ($existing) {
                    DB::table('master.rkap')
                        ->where('id', $existing->id)
                        ->update([
                            'jumlah' => $nilaiJumlah,
                            'lastupdate_by' => Auth::id(),
                            'lastupdate_on' => now(),
                        ]);
                } else {
                    DB::table('master.rkap')->insert([
                        'fungsi' => $kodeFungsi,
                        'tahun' => $validated['tahun'],
                        'bulan' => $validated['bulan'],
                        'jumlah' => $nilaiJumlah,
                        'row_status' => 'ACTIVE',
                        'created_by' => Auth::id(),
                        'created_on' => now(),
                    ]);
                }
            }
        });

        return back()->with('success', 'Data RKAP berhasil diperbarui.');
    }
}
