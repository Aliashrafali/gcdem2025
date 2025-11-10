<?php

namespace App\Http\Controllers;

use App\Models\University;
use Illuminate\Http\Request;

class UniversityController extends Controller
{
    //
    public function index()
    {
        $universities = University::latest()->get();
        return Inertia('Universities/Index', ['universities' => $universities]);
    }

    public function create()
    {
        return Inertia('Universities/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'slug' => 'nullable|unique:universities,slug',
            'country' => 'required',
            'email' => 'nullable|email|unique:universities,email',
            'phone' => 'nullable|regex:/^[0-9]{10}$/',
        ], [
            'phone.regex' => 'The phone number must be a valid 10-digit number.',
        ]);


        University::create($request->all());
        return redirect()->route('university.index');
    }

    public function edit(University $university)
    {
        return Inertia('Universities/Create', ['university' => $university]);
    }

    public function update(Request $request, University $university)
    {
        $request->validate([
            'name' => 'required',
            'country' => 'required',
            'slug' => 'nullable|unique:universities,slug,' . $university->id,
            'email' => 'nullable|email|unique:universities,email,' . $university->id,
            'phone' => 'nullable|regex:/^[0-9]{10}$/',
        ], [
            'phone.regex' => 'The phone number must be a valid 10-digit number.',
        ]);

        $university->update($request->all());
        return redirect()->route('university.index');
    }

    public function show(University $university)
    {
        return Inertia('Universities/Show', ['university' => $university]);
    }

    public function destroy(University $university)
    {
        $university->active = false;
        $university->save();
        return redirect()->route('university.index');
    }
}

