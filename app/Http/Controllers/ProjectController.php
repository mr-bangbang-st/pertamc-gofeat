<?php

namespace App\Http\Controllers;

use App\Models\ProjectView;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        $projects = ProjectView::select([
            'asset_id',
            'jenis',
            'io_no',
            'nama_project',
            'pemberi_tugas',
            'no_kontrak',
            'nilai_kontrak',
            'tgl_mulai',
            'tgl_selesai',
            'nama_pm',
            'project_status',
            'catatan',
        ])->get();

        return Inertia::render('projects/index', [
            'projects' => $projects,
        ]);
    }
}
