<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class University extends Model
{
    //
    protected $fillable = ['name', 'slug', 'country', 'email', 'phone', 'active'];
}
