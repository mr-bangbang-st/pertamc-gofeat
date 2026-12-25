<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LokasiView extends Model
{
    // Sesuaikan nama tabel/schema jika perlu, misal: 'master.lokasi'
    protected $table = 'master.lokasi';

    protected $fillable = [
        'nama_lokasi',
        'latitude',
        'longitude',
    ];

    protected function casts(): array
    {
        return [
            'latitude' => 'float',
            'longitude' => 'float',
        ];
    }
}
