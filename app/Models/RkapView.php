<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RkapView extends Model
{
    protected $table = 'master.rkap';
    protected $primaryKey = 'id';
    public $incrementing = false;
    public $timestamps = false;
}
