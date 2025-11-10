<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    //
    protected $fillable = [
        'title',
        'image',
        'thumb_image',
        'order',
        'tags',
        'width',
        'height',
        'type',
        'active'
    ];
}
