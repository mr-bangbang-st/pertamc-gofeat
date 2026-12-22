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

    $rkapYtd = 50;
    $revenueYtd = 35;
    $deviasiYtd = $revenueYtd - $rkapYtd; 

    $rkapCM = 39;
    $revenueCM = 35;
    $deviasiCM = $revenueCM - $rkapCM  ; 

    $revenueLM = 25;
    $deviasiLM_CM = $revenueCM - $revenueLM; 

        return Inertia::render('dashboard/revenue', [
            'rkapVsRevenueData' => [
                'labels' => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                'datasets' => [
                    [
                        'label' => 'RKAP',
                        'data' =>  [10, 20, 55, 75, 80, 90, 95, 112, 123, 135, 160, 187],
                        'borderColor' => '#67b7dc',
                        'pointBorderColor' => '#67b7dc',
                        'pointBackgroundColor' => '#67b7dc',
                        'pointBorderWidth' => '2',
                        'pointHoverRadius' => '4',
                        'pointHoverBorderWidth' => '1',
                        'pointRadius' =>'5',
                        'backgroundColor' => '#67b7dc',
                        //'backgroundColor' => '#94A3B8',
                    ],
                    [
                        'label' => 'Revenue',
                        'data' =>  [10, 10, 25, 35, 30, 30, 55, 80, 83, 76],
                        'borderColor' => '#003399',
                        'pointBorderColor' => '#003399',
                        'pointBackgroundColor'=> '#003399',                        
                        'pointBorderWidth'=> '2',
                        'pointHoverRadius'=> '4',
                        'pointHoverBorderWidth'=> '1',
                        'pointRadius' => '5',
                        'backgroundColor' => '#003399',
                        //'backgroundColor' => '#2563EB',
                    ],
                ],
            ],
            'rkapVsRevenueDataYTD' => [
                'labels' => [""],
                'datasets' => [
                    [
                        'label' => 'RKAP (YTD)',
                        'data' =>  [$rkapYtd],
                        'backgroundColor' => '#67b7dc',                       
                    ],
                    [
                        'label' => 'Revenue (YTD)',
                        'data' =>  [$revenueYtd],                                              
                        'backgroundColor' => '#003399',                        
                    ],
                    [
                        'label' => 'Deviasi (YTD)',
                        'data' =>  [$deviasiYtd],
                        'borderColor' => 'rgba(255, 159, 64)',                        
                        'backgroundColor' => 'rgba(255, 159, 64, 0.2)',
                        'borderWidth' => '1',			            
                    ],
                ],
            ],
            'rkapVsRevenueDataCM' => [
                'labels' => [""],
                'datasets' => [
                    [
                        'label' => 'RKAP (CM)',
                        'data' =>  [$rkapCM],
                        'backgroundColor' => '#67b7dc',                       
                    ],
                    [
                        'label' => 'Revenue (CM)',
                        'data' =>  [$revenueCM],                                         
                        'backgroundColor' => '#003399',                        
                    ],
                    [
                        'label' => 'Deviasi (CM)',
                        'data' =>  [$deviasiCM],
                        'borderColor' => 'rgba(255, 159, 64)',                        
                        'backgroundColor' => 'rgba(255, 159, 64, 0.2)',
                        'borderWidth' => '1',			            
                    ],
                ],
            ],
             'rkapVsRevenueDataLM' => [
                'labels' => [""],
                'datasets' => [
                    [
                        'label' => 'Revenue (LM)',
                        'data' =>   [$revenueLM],      
                        'backgroundColor' => '#67b7dc',                       
                    ],
                    [
                        'label' => 'Revenue (CM)',
                        'data' =>  [$revenueCM],                                                
                        'backgroundColor' => '#003399',                        
                    ],
                    [
                        'label' => 'Deviasi (CM-LM)',
                        'data' =>   [$deviasiLM_CM],      
                        'borderColor' => 'rgba(255, 159, 64)',                        
                        'backgroundColor' => 'rgba(255, 159, 64, 0.2)',
                        'borderWidth' => '1',			            
                    ],
                ],
            ],
        ]);
    }

    // Halaman Dashboard 2:  Unbilled
    public function unbilled(): Response
    {
        return Inertia::render('dashboard/unbilled', [
            'unbilledBlnData' => [
                'labels' => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                'datasets' => [
                    [
                        'label' => 'Termin',
                         'data' => [10, 20, 55, 75,30, 20, 55, 75,23, 10,12, 12],
                        'backgroundColor' => '#10b981',
                    ],
                     [
                        'label' => 'Non Termin',
                         'data' => [5, 19, 15, 35, 10, 10, 25, 25, 11, 34, 12, 30],
                        'backgroundColor' => '#1f5f4a',
                    ],
                ],         
            ],
             'unbilledUnitData' => [
                'labels' => ["EPC", "OM", "PS", "CMPS"],
                'datasets' => [
                    [
                        'label' => 'Termin',
                         'data' => [10, 20, 55, 75],
                        'backgroundColor' => '#10b981',
                    ],
                     [
                        'label' => 'Non Termin',
                         'data' => [5, 19, 15, 35],
                        'backgroundColor' => '#1f5f4a',
                    ],
                ],         
            ],
        ]);
    }

    // Halaman Dashboard 3: Operasional / Proyek
    public function summary(): Response
    {
        return Inertia::render('dashboard/summary', [
            'statusData' => [
                'labels' => ['EPC', 'OM', 'PS', 'CMPS'],
                'datasets' => [
                    [
                        'label' => 'Started Yet',
                         'data' => [40, 20, 55, 75,],
                        //'backgroundColor' => ['rgba(255, 205, 86,0.2)', 'rgba(255, 205, 86,0.2)', 'rgba(255, 205, 86,0.2)', 'rgba(255, 205, 86,0.2)'],
                        'backgroundColor' => ['#DBEAFE', '#DBEAFE', '#DBEAFE', '#DBEAFE'],
                    ],
                    [
                        'label' => 'On Going',
                         'data' => [50, 20, 55, 75,],
                        //'backgroundColor' => ['#3B82F6', 'rgba(75, 192, 192,0.2)', 'rgba(75, 192, 192,0.2)', 'rgba(75, 192, 192,0.2)'],
                        'backgroundColor' => ['#60A5FA', '#60A5FA', '#60A5FA', '#60A5FA'],
                    ],
                    [
                        'label' => 'Finished',
                         'data' => [10, 20, 55, 75,],
                        //'backgroundColor' => ['#10B981', 'rgba(255, 99, 132,0.2)', 'rgba(255, 99, 132,0.2)', 'rgba(255, 99, 132,0.2)'],
                        'backgroundColor' => ['#2563EB', '#2563EB', '#2563EB', '#2563EB'],
                    ],
                    [
                        'label' => 'Closed',
                         'data' => [10, 20, 55, 75,],
                        //'backgroundColor' => ['#6366F1', 'rgba(153, 102, 255,0.2)', 'rgba(153, 102, 255,0.2)', 'rgba(153, 102, 255,0.2)'],
                        'backgroundColor' => ['#1E3A8A', '#1E3A8A', '#1E3A8A', '#1E3A8A'],
                    ],
                ],
            ],
            'statusPieData' => [
                'labels' => ['Started Yet', 'On Going', 'Finished', 'Closed'],
                'datasets' => [
                    [
                        'label' => 'Status Proyek',
                         'data' => [10, 20, 55, 75,],
                       // 'backgroundColor' => ['rgba(255, 205, 86,0.2)', 'rgba(75, 192, 192,0.2)', 'rgba(255, 99, 132,0.2)', 'rgba(153, 102, 255,0.2)'],
                        'backgroundColor' => ['#DBEAFE', '#60A5FA', '#2563EB', '#1E3A8A'],
                    ]
                ],
            ],

             'statusBOAData' => [
                'labels' => ['EPC', 'OM', 'PS', 'CMPS'],
                'datasets' => [
                    [
                        'label' => 'Behind',
                        'data' => [10, 20, 55, 75,],
                        //'backgroundColor' => ['rgba(235, 77, 75,0.8)', 'rgba(235, 77, 75,0.8)', 'rgba(235, 77, 75,0.8)', 'rgba(235, 77, 75,0.8)'],
                        'backgroundColor' => ['#CCFBF1', '#CCFBF1', '#CCFBF1', '#CCFBF1'],
                    ],
                    [
                        'label' => 'On Track',
                        'data' => [10, 20, 55, 75,],
                        //'backgroundColor' => ['rgba(249, 202, 36,0.4)', 'rgba(249, 202, 36,0.4)', 'rgba(249, 202, 36,0.4)', 'rgba(249, 202, 36,0.4)'],
                        'backgroundColor' => ['#2DD4BF', '#2DD4BF', '#2DD4BF', '#2DD4BF'],
                    ],
                    [
                        'label' => 'A Head',
                        'data' => [10, 20, 55, 75,],
                        //'backgroundColor' => ['rgba(106, 176, 76,0.5)', 'rgba(106, 176, 76,0.5)', 'rgba(106, 176, 76,0.5)', 'rgba(106, 176, 76,0.5)'],
                        'backgroundColor' => ['#0D9488', '#0D9488', '#0D9488', '#0D9488'],
                    ],                   
                ],
            ],
            'statusPieBOAData' => [
                'labels' => ['Behind', 'On Track', 'A Head'],
                'datasets' => [
                    [
                        'label' => 'Status Proyek',
                         'data' => [10, 20, 55,],
                        //'backgroundColor' => ['rgba(235, 77, 75,0.8)', 'rgba(249, 202, 36,0.4)', 'rgba(106, 176, 76,0.5)'],
                        'backgroundColor' => ['#CCFBF1', '#2DD4BF', '#0D9488'],
                    ]
                ],
            ],

             'statusBehindData' => [
                'labels' => ['EPC', 'OM', 'PS', 'CMPS'],
                'datasets' => [
                    [
                         'label' => 'Behind Minus',
                         'data' => [40, 20, 55, 75,],
                         //'backgroundColor' => ['rgba(235, 77, 75,0.2)', 'rgba(235, 77, 75,0.2)','rgba(235, 77, 75,0.2)', 'rgba(235, 77, 75,0.2)'],                         
                         'backgroundColor' => ['#FECACA', '#FECACA','#FECACA', '#FECACA'],                         
                    ],
                    [
                        'label' => 'Behind Flat',
                        'data' => [50, 30, 55, 75,],
                        //'backgroundColor' => ['rgba(235, 77, 75,0.5)','rgba(235, 77, 75,0.5)', 'rgba(235, 77, 75,0.5)', 'rgba(235, 77, 75,0.5)'],
                        'backgroundColor' => ['#F87171','#F87171', '#F87171', '#F87171'],
                        
                    ],
                    [
                        'label' => 'Behind Plus',
                        'data' => [50, 120, 55, 75,],
                        //'backgroundColor' => ['rgba(235, 77, 75,0.8)','rgba(235, 77, 75,0.8)', 'rgba(235, 77, 75,0.8)', 'rgba(235, 77, 75,0.8)'],
                        'backgroundColor' => ['#DC2626','#DC2626', '#DC2626', '#DC2626'],
                        
                    ]                    
                ],
            ],
            'statusPieBehindData' => [
                'labels' => ['Behind Minus', 'Behind Flat', 'Behind Plus'],
                'datasets' => [
                    [
                        'label' => 'Status Proyek',
                         'data' => [40, 20, 55],
                        //'backgroundColor' => ['rgba(235, 77, 75,0.2)', 'rgba(235, 77, 75,0.5)','rgba(235, 77, 75,0.8)'],
                        'backgroundColor' => ['#FECACA', '#F87171','#DC2626'],
                    ]
                ],
            ],
        ]);
    }
}
