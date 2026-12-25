<?php

namespace App\Http\Controllers;

use App\Models\LokasiView;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class LokasiController extends Controller
{
    public function index()
    {
        return Inertia::render('lokasi/index', [
            'lokasis' => LokasiView::orderBy('id', 'desc')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateAndParse($request);
        LokasiView::create($data);

        return redirect()->back();
    }

    public function update(Request $request, LokasiView $lokasi)
    {
        $data = $this->validateAndParse($request);
        $lokasi->update($data);

        return redirect()->back();
    }

    public function destroy(LokasiView $lokasi)
    {
        $lokasi->delete();

        return redirect()->back();
    }

    private function validateAndParse(Request $request): array
    {
        $request->validate([
            'nama_lokasi' => 'required|string|max:255',
            'koordinat'   => ['required', 'string', 'regex:/^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/'],
        ], [
            'koordinat.regex' => 'Format harus "latitude, longitude", contoh: -6.2088, 106.8456',
        ]);

        [$latStr, $lngStr] = array_map('trim', explode(',', $request->koordinat));
        $lat = (float) $latStr;
        $lng = (float) $lngStr;

        if ($lat < -90 || $lat > 90 || $lng < -180 || $lng > 180) {
            throw ValidationException::withMessages([
                'koordinat' => 'Nilai latitude harus antara -90 s/d 90 dan longitude antara -180 s/d 180.',
            ]);
        }

        return [
            'nama_lokasi' => $request->nama_lokasi,
            'latitude'    => $lat,
            'longitude'   => $lng,
        ];
    }
}
