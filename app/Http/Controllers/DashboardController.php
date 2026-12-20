<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;
//use Illuminate\Http\Request;

class DashboardController extends Controller
{
    // Halaman Dashboard 1: Ringkasan Utama
    public function revenue(): Response
    {
        return Inertia::render('dashboard/revenue', [
            'rkapVsRevenueData' => [
                'labels' => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                'datasets' => [
                    [
                        'label' => 'RKAP',
                        'data' =>  [10, 20, 55, 75, 80, 90, 95, 112, 123, 135, 160, 187],
                        'borderColor' => '#003399',
                        'pointBorderColor' => '#003399',
                        'pointBackgroundColor' => '#003399',
                        'pointBorderWidth' => '2',
                        'pointHoverRadius' => '4',
                        'pointHoverBorderWidth' => '1',
                        'pointRadius' =>'5',
                        'backgroundColor' => '#003399',
                    ],
                    [
                        'label' => 'Revenue',
                        'data' =>  [10, 10, 25, 35, 30, 30, 55, 80, 83, 76],
                        'borderColor' => '#67b7dc',
                        'pointBorderColor' => '#67b7dc',
                        'pointBackgroundColor'=> '#67b7dc',                        
                        'pointBorderWidth'=> '2',
                        'pointHoverRadius'=> '4',
                        'pointHoverBorderWidth'=> '1',
                        'pointRadius' => '5',
                        'backgroundColor' => '#67b7dc',
                    ],
                ],
            ],
            'rkapVsRevenueDataYTD' => [
                'labels' => [""],
                'datasets' => [
                    [
                        'label' => 'RKAP (YTD)',
                        'data' =>  [50],
                        'borderColor' => '#003399',                        
                        'backgroundColor' => '#003399',
                        'borderWidth' => '1',
			            'fill' => 'false',
                    ],
                    [
                        'label' => 'RKAP (YTD)',
                        'data' =>  [35],
                        'borderColor' => '#67b7dc',                        
                        'backgroundColor' => '#67b7dc',
                        'borderWidth' => '1',
			            'fill' => 'false',
                    ],
                    [
                        'label' => 'Deviasi (YTD)',
                        'data' =>  [5],
                        'borderColor' => 'rgba(255, 159, 64)',                        
                        'backgroundColor' => 'rgba(255, 159, 64, 0.2)',
                        'borderWidth' => '1',
			            'fill' => 'false',
                    ],
                ],
            ],
        ]);
    }

    // Halaman Dashboard 2: Keuangan / Anggaran
    public function unbilled(): Response
    {
        return Inertia::render('dashboard/unbilled', [
            'chartData' => [
                'labels' => ['Q1', 'Q2', 'Q3', 'Q4'],
                'datasets' => [
                    [
                        'label' => 'Pengeluaran (Juta)',
                         'data' => [10, 20, 55, 75,],
                        'backgroundColor' => '#10b981',
                    ],
                ],
            ],
        ]);
    }

    // Halaman Dashboard 3: Operasional / Proyek
    public function summary(): Response
    {
        return Inertia::render('dashboard/summary', [
            'chartData' => [
                'labels' => ['EPC', 'OM', 'PS', 'CMPS'],
                'datasets' => [
                    [
                        'label' => 'Proyek Aktif',
                         'data' => [10, 20, 55, 75,],
                        'backgroundColor' => ['#3b82f6', '#8b5cf6', '#f59e0b', '#ec4899'],
                    ],
                ],
            ],
        ]);
    }
}
