<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Emergency extends Model
{
    //
    protected $fillable = ['name', 'relation', 'email', 'phone', 'student_id'];
}
