<?php

namespace App\Http\Controllers;

use App\Models\Tracker;
use Illuminate\Http\Request;

class TrackerController extends Controller
{
    //
    public function index()
    {
        $trackers = Tracker::latest()->get();
        $data = [
            'trackers' => $trackers
        ];
        return Inertia('Tracker/Index', ['trackers' => $trackers, 'data' => $data]);
    }
}
