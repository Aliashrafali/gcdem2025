<?php

namespace App\Http\Controllers;

use App\Models\Tag;
use Illuminate\Http\Request;

class TagController extends Controller
{
    //

    public function list()
    {
        $tags = Tag::orderBy('name')->get();
        return response()->json($tags);
    }
}
