<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use Illuminate\Http\Request;

class LeadController extends Controller
{
    //
    public $statuses = [
        ['value' => 1, 'name' => 'New'],
        ['value' => 2, 'name' => 'Contacted'],
        ['value' => 3, 'name' => 'Qualified'],
        ['value' => 4, 'name' => 'Lost'],
        ['value' => 5, 'name' => 'Closed'],
    ];
    public $sources = [
        ['value' => 1, 'name' => 'Facebook'],
        ['value' => 2, 'name' => 'Google'],
        ['value' => 3, 'name' => 'Instagram'],
        ['value' => 4, 'name' => 'Twitter'],
        ['value' => 5, 'name' => 'Linkedin'],
        ['value' => 6, 'name' => 'Friends'],
        ['value' => 7, 'name' => 'Website'],
        ['value' => 8, 'name' => 'Others'],
    ];
    public $types = [
        ['value' => 1, 'name' => 'Student'],
        ['value' => 2, 'name' => 'Visa'],
        ['value' => 3, 'name' => 'Others'],
    ];

    public function index()
    {
        $leads = Lead::latest()->get();
        return Inertia('Lead/Index', ['leads' => $leads]);
    }

    public function create()
    {

        return Inertia('Lead/Create', ['sources' => $this->sources, 'types' => $this->types, 'statuses' => $this->statuses]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:leads,email',
        ]);

        Lead::create($request->all());
        return redirect()->route('lead.index');
    }

    // this is called from the website
    public function contact(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required',
                'email' => 'required|email',
            ]);
            $data = $request->all();
            $data['source'] = 'Website';
            Lead::create($data);
            return response()->json(['message' => 'Contact successfully']);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to contact',
                'status' => 'error',
                'error' => $e->getMessage()
            ]);
        }
    }


    public function edit(Lead $lead)
    {
        return Inertia('Lead/Create', ['lead' => $lead, 'sources' => $this->sources, 'types' => $this->types, 'statuses' => $this->statuses]);
    }

    public function update(Request $request, Lead $lead)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:leads,email,' . $lead->id,
        ]);

        $lead->update($request->all());
        return redirect()->route('lead.index');
    }

    public function destroy(Lead $lead)
    {
        $lead->active = false;
        $lead->save();
        return redirect()->route('lead.index');
    }
}
