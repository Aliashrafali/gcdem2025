<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tracker extends Model
{
    //
    protected $fillable = [
        'browser',
        'operating_system',
        'device',
        'device_model',
        'title',
        'page',
        'ip_address',
        'country',
    ];
}
