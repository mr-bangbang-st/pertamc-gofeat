<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProjectView extends Model
{
    protected $table = 'asset.vw_project';
    protected $primaryKey = 'asset_id';
    public $incrementing = false;
    public $timestamps = false;
}
