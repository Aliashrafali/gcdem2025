<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Settings;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function index()
    {
        $setting = Settings::first();
        return Inertia::render('Settings', [
            'setting' => $setting
        ]);
    }

    public function getSettings()
    {
        $setting = Settings::first();
        return response()->json($setting);
    }

    public function store(Request $request)
    {
        $request->validate([
            'org_name' => 'required',
            'org_email' => 'required|email',
            'org_phone' => 'required|regex:/^\+?[0-9]{10,15}$/',
            'org_address' => 'required',
        ]);

        $setting = Settings::first();
        if(!$setting) {
            Settings::create($request->all());
        } else {
            $setting->update($request->all());
        }
        return redirect()->back()->with('success', 'Settings updated successfully');
    }
}
