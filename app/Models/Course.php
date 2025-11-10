<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    //
    protected $fillable = [
        'name', 'description', 'university_id', 'intake', 'year', 'start_date', 'end_date', 
        'level', 'duration', 'field_id', 'language', 'requirement', 'fees', 'active', 'created_by'
    ];
}
