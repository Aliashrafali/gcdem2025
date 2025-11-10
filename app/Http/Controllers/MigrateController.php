<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;

class MigrateController extends Controller
{
    //
    public function index()
    {
        Artisan::call('migrate');
        $output = Artisan::output();
        return response()->json([
            'version' => '1.0.0',
            'message' => 'Migration completed', 'log' => $output]);
    }

    public function refresh()
    {
        Artisan::call('migrate:refresh --seed');
        $output = Artisan::output();
        return response()->json(['message' => 'Migration completed', 'log' => $output]);
    }

    public function clear()
    {
        Artisan::call('cache:clear');
        $output = Artisan::output();
        return response()->json(['message' => 'Migration completed', 'log' => $output]);
    }
}
