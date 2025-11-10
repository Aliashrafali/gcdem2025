<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'type',
        'slug',
        'content',
        'topImage',
        'sideImage',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'meta_image',
        'is_active',
    ];
}
