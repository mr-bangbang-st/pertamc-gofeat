<?php

namespace App\Http\Controllers;

use App\Models\LokasiView;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    // Halaman Dashboard 1: Ringkasan Utama
    public function revenue(Request $request): Response
    {
        $tahun = (string) $request->input('tahun', date('Y'));

        // 1. Tarik data dari database
        $rawRkap = $this->getRkap($tahun);
        $rawRevenue = $this->getRevenue($tahun);

        // 2. Petakan hasil query bulanan ke array berdasarkan bulan (1 - 12)
        $rkapMap = [];
        foreach ($rawRkap as $row) {
            $item = (array) $row;
            $bulanNum = (int) $item['bulan'];
            $rkapMap[$bulanNum] = (float) ($item['nilai'] ?? 0);
        }

        $revenueMap = [];
        $maxBulanRevenue = 0;
        foreach ($rawRevenue as $row) {
            $item = (array) $row;
            $bulanNum = (int) $item['bulan'];
            $revenueMap[$bulanNum] = (float) ($item['nilai'] ?? 0);

            if ($bulanNum > $maxBulanRevenue) {
                $maxBulanRevenue = $bulanNum;
            }
        }

        // 3. Susun array KUMULATIF Januari (1) - Desember (12)
        $rkapData = [];
        $revenueData = [];

        $cumRkap = 0;
        $cumRevenue = 0;

        for ($m = 1; $m <= 12; $m++) {
            $cumRkap += $rkapMap[$m] ?? 0;
            $rkapData[] = $cumRkap;

            if ($m <= $maxBulanRevenue) {
                $cumRevenue += $revenueMap[$m] ?? 0;
                $revenueData[] = $cumRevenue;
            }
        }

        // 4. Hitung YTD (Kumulatif), Current Month (CM Bulanan), dan Last Month (LM Bulanan)
        $cmIndex = $maxBulanRevenue > 0 ? $maxBulanRevenue : (int) date('n');
        $lmIndex = $cmIndex > 1 ? $cmIndex - 1 : 0;

        $rkapYtd = $rkapData[$cmIndex - 1] ?? 0;
        $revenueYtd = $revenueData[$cmIndex - 1] ?? 0;
        $deviasiYtd = $revenueYtd - $rkapYtd;

        $rkapCM = $rkapMap[$cmIndex] ?? 0;
        $revenueCM = $revenueMap[$cmIndex] ?? 0;
        $deviasiCM = $revenueCM - $rkapCM;

        $revenueLM = $lmIndex > 0 ? ($revenueMap[$lmIndex] ?? 0) : 0;
        $deviasiLM_CM = $revenueCM - $revenueLM;

        return Inertia::render('dashboard/revenue', [
            'rkapVsRevenueData' => [
                'labels' => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                'datasets' => [
                    [
                        'label' => 'RKAP',
                        'data' => $rkapData,
                        'borderColor' => '#67b7dc',
                        'pointBorderColor' => '#67b7dc',
                        'pointBackgroundColor' => '#67b7dc',
                        'pointBorderWidth' => 2,
                        'pointHoverRadius' => 7,
                        'pointHoverBorderWidth' => 2,
                        'pointRadius' => 5,
                        'backgroundColor' => '#67b7dc',
                    ],
                    [
                        'label' => 'Revenue',
                        'data' => $revenueData,
                        'borderColor' => '#003399',
                        'pointBorderColor' => '#003399',
                        'pointBackgroundColor' => '#003399',
                        'pointBorderWidth' => 2,
                        'pointHoverRadius' => 7,
                        'pointHoverBorderWidth' => 2,
                        'pointRadius' => 5,
                        'backgroundColor' => '#003399',
                    ],
                ],
            ],
            'rkapVsRevenueDataYTD' => [
                'labels' => [""],
                'datasets' => [
                    [
                        'label' => 'RKAP (YTD)',
                        'data' => [$rkapYtd],
                        'backgroundColor' => '#67b7dc',
                    ],
                    [
                        'label' => 'Revenue (YTD)',
                        'data' => [$revenueYtd],
                        'backgroundColor' => '#003399',
                    ],
                    [
                        'label' => 'Deviasi (YTD)',
                        'data' => [$deviasiYtd],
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
                        'data' => [$rkapCM],
                        'backgroundColor' => '#67b7dc',
                    ],
                    [
                        'label' => 'Revenue (CM)',
                        'data' => [$revenueCM],
                        'backgroundColor' => '#003399',
                    ],
                    [
                        'label' => 'Deviasi (CM)',
                        'data' => [$deviasiCM],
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
                        'data' => [$revenueLM],
                        'backgroundColor' => '#67b7dc',
                    ],
                    [
                        'label' => 'Revenue (CM)',
                        'data' => [$revenueCM],
                        'backgroundColor' => '#003399',
                    ],
                    [
                        'label' => 'Deviasi (CM-LM)',
                        'data' => [$deviasiLM_CM],
                        'borderColor' => 'rgba(255, 159, 64)',
                        'backgroundColor' => 'rgba(255, 159, 64, 0.2)',
                        'borderWidth' => '1',
                    ],
                ],
            ],
        ]);
    }
    // Halaman Dashboard 2: Unbilled
    public function unbilled(): Response
    {
        return Inertia::render('dashboard/unbilled', [
            'unbilledBlnData' => [
                'labels' => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                'datasets' => [
                    [
                        'label' => 'Termin',
                        'data' => array(10, 20, 55, 75, 30, 20, 55, 75, 23, 10, 12, 12),
                        'backgroundColor' => '#10b981',
                    ],
                    [
                        'label' => 'Non Termin',
                        'data' => array(5, 19, 15, 35, 10, 10, 25, 25, 11, 34, 12, 30),
                        'backgroundColor' => '#1f5f4a',
                    ],
                ],
            ],
            'unbilledUnitData' => [
                'labels' => ["EPC", "OM", "PS", "CMPS"],
                'datasets' => [
                    [
                        'label' => 'Termin',
                        'data' => array(10, 20, 55, 75),
                        'backgroundColor' => '#10b981',
                    ],
                    [
                        'label' => 'Non Termin',
                        'data' => array(5, 19, 15, 35),
                        'backgroundColor' => '#1f5f4a',
                    ],
                ],
            ],
        ]);
    }

    // Halaman Dashboard 3: Operasional / Proyek
     public function summary(Request $request): Response
    {
        $tahun = (string) $request->input('tahun', '2022');
        $rawStatusProyek = $this->getStatusProyek($tahun);

        // Petakan hasil query berdasarkan jenis (EPC, OM, PS, CMPS)
        $statusMap = [];
        foreach ($rawStatusProyek as $row) {
            $item = (array) $row;
            $jenis = strtoupper(trim($item['jenis'] ?? ''));

            $rawJenis = strtoupper(trim($item['jenis'] ?? ''));

            // Mapping nilai dari database ke label chart
            $jenis = match ($rawJenis) {
               'TMPP'  => 'CMPS',
                default => $rawJenis,
            };

            $statusMap[$jenis] = [
                'started_yet' => (int) ($item['started_yet'] ?? 0),
                'on_going'    => (int) ($item['on_going'] ?? 0),
                'finished'    => (int) ($item['finished'] ?? 0),
                'closed'      => (int) ($item['closed'] ?? 0),
            ];
        }

        // Susun array sesuai urutan label chart
        $unitLabels = ['EPC', 'O&M', 'PS', 'CMPS'];
        $startedYetData = [];
        $onGoingData = [];
        $finishedData = [];
        $closedData = [];

        foreach ($unitLabels as $unit) {
            $startedYetData[] = $statusMap[$unit]['started_yet'] ?? 0;
            $onGoingData[]    = $statusMap[$unit]['on_going'] ?? 0;
            $finishedData[]   = $statusMap[$unit]['finished'] ?? 0;
            $closedData[]     = $statusMap[$unit]['closed'] ?? 0;
        }
    
        return Inertia::render('dashboard/summary', [
            'statusProyekData' => [
                'labels' => $unitLabels,
                'datasets' => [
                    [
                        'label' => 'Started Yet',
                        'data' => $startedYetData,
                        'backgroundColor' => ['#DBEAFE', '#DBEAFE', '#DBEAFE', '#DBEAFE'],
                    ],
                    [
                        'label' => 'On Going',
                        'data' => $onGoingData,
                        'backgroundColor' => ['#60A5FA', '#60A5FA', '#60A5FA', '#60A5FA'],
                    ],
                    [
                        'label' => 'Finished',
                        'data' => $finishedData,
                        'backgroundColor' => ['#2563EB', '#2563EB', '#2563EB', '#2563EB'],
                    ],
                    [
                        'label' => 'Closed',
                        'data' => $closedData,
                        'backgroundColor' => ['#1E3A8A', '#1E3A8A', '#1E3A8A', '#1E3A8A'],
                    ],
                ],
            ],
            'statusProyekPieData' => [
                'labels' => ['Started Yet', 'On Going', 'Finished', 'Closed'],
                'datasets' => [
                    [
                        'label' => 'Status Proyek',
                        // Otomatis menjumlahkan total masing-masing status untuk Pie Chart
                        'data' => [
                            array_sum($startedYetData),
                            array_sum($onGoingData),
                            array_sum($finishedData),
                            array_sum($closedData),
                        ],
                        'backgroundColor' => ['#DBEAFE', '#60A5FA', '#2563EB', '#1E3A8A'],
                    ]
                ],
            ],
            'statusBOAData' => [
                'labels' => ['EPC', 'OM', 'PS', 'CMPS'],
                'datasets' => [
                    [
                        'label' => 'Behind',
                        'data' => array(10, 20, 55, 75),
                        'backgroundColor' => ['#CCFBF1', '#CCFBF1', '#CCFBF1', '#CCFBF1'],
                    ],
                    [
                        'label' => 'On Track',
                        'data' => array(10, 20, 55, 75),
                        'backgroundColor' => ['#2DD4BF', '#2DD4BF', '#2DD4BF', '#2DD4BF'],
                    ],
                    [
                        'label' => 'A Head',
                        'data' => array(10, 20, 55, 75),
                        'backgroundColor' => ['#0D9488', '#0D9488', '#0D9488', '#0D9488'],
                    ],
                ],
            ],
            'statusPieBOAData' => [
                'labels' => ['Behind', 'On Track', 'A Head'],
                'datasets' => [
                    [
                        'label' => 'Status Proyek',
                        'data' => array(10, 20, 55),
                        'backgroundColor' => ['#CCFBF1', '#2DD4BF', '#0D9488'],
                    ]
                ],
            ],
            'statusBehindData' => [
                'labels' => ['EPC', 'OM', 'PS', 'CMPS'],
                'datasets' => [
                    [
                        'label' => 'Behind Minus',
                        'data' => array(40, 20, 55, 75),
                        'backgroundColor' => ['#FECACA', '#FECACA', '#FECACA', '#FECACA'],
                    ],
                    [
                        'label' => 'Behind Flat',
                        'data' => array(50, 30, 55, 75),
                        'backgroundColor' => ['#F87171', '#F87171', '#F87171', '#F87171'],
                    ],
                    [
                        'label' => 'Behind Plus',
                        'data' => array(50, 120, 55, 75),
                        'backgroundColor' => ['#DC2626', '#DC2626', '#DC2626', '#DC2626'],
                    ]
                ],
            ],
            'statusPieBehindData' => [
                'labels' => ['Behind Minus', 'Behind Flat', 'Behind Plus'],
                'datasets' => [
                    [
                        'label' => 'Status Proyek',
                        'data' => array(40, 20, 55),
                        'backgroundColor' => ['#FECACA', '#F87171', '#DC2626'],
                    ]
                ],
            ],
        ]);
    }


    public function peta()
    {
        return Inertia::render('dashboard/peta', [
            'lokasis' => LokasiView::select('id', 'nama_lokasi', 'latitude', 'longitude')->get(),
        ]);
    }
    // Query RKAP per bulan
    private function getRkap(string $tahun): array
    {
        $sql = "
            SELECT bulan,
                   sum(jumlah) as nilai
            FROM master.rkap
            WHERE tahun = ?
            GROUP BY bulan
            ORDER BY bulan;
        ";

        return DB::select($sql, [$tahun]);
    }

    // Query Revenue per bulan
    private function getRevenue(string $tahun): array
    {
        $sql = "
            SELECT
                substring(properties ->> 'progres_actual_date'::text, 4, 2) as bulan,
                sum(NULLIF(properties ->> 'progres_actual_rp'::text, '')::numeric) AS nilai
            FROM asset.master_data_detail
            WHERE stereotype = 'PROGRES-TASK'
              AND row_status::text = 'ACTIVE'
              AND asset_id = '86'
              AND parent_id = 0
              AND right(properties ->> 'progres_actual_date'::text, 4) = ?
            GROUP BY substring(properties ->> 'progres_actual_date'::text, 4, 2),
                     right(properties ->> 'progres_actual_date'::text, 4);
        ";

        return DB::select($sql, [$tahun]);
    }

        // Query Status Proyek per Jenis
    private function getStatusProyek(string $tahun): array
    {
        $sql = "
            SELECT 
                UPPER(jenis) AS jenis,
                COUNT(*) FILTER (WHERE project_status = '1') AS started_yet,
                COUNT(*) FILTER (WHERE project_status = '2') AS on_going,
                COUNT(*) FILTER (WHERE project_status = '3') AS finished,
                COUNT(*) FILTER (WHERE project_status = '5') AS closed
            FROM asset.vw_project_mtz
            WHERE thn_mulai = ?
            GROUP BY UPPER(jenis)
            ORDER BY jenis;
        ";

        return DB::select($sql, [$tahun]);
    }

}
