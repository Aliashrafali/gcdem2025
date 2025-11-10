<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Testimony;
use Illuminate\Http\Request;

class TestimonyController extends Controller
{
    //

    public function index()
    {
        $testimonies = Testimony::latest()->get();
        return Inertia::render('Testimony/Index', [
            'testimonies' => $testimonies
        ]);
    }

    public function create()
    {
        return Inertia::render('Testimony/Create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required',
            'content' => 'required',
            'image' => 'required',
            'tagline' => 'required',
            'url' => 'required',
            'star' => 'required|numeric|min:0|max:5'
        ]);

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_testimony.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);
            $data['image'] =  '/images/uploads/'. $imageName;
        }

        Testimony::create($data);

        return redirect()->route('testimony.index');
    }

    
    public function store_custom(Request $request, $id)
    {
        $testimony = Testimony::findOrFail($id);
        $data = $request->validate([
            'name' => 'required',
            'content' => 'required',
            'image' => 'required',
            'tagline' => 'required',
            'url' => 'required',
            'star' => 'required|numeric|min:0|max:5'
        ]);

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_testimony.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);
            $data['image'] =  '/images/uploads/'. $imageName;
        }

       
        $testimony->update($data);

        return response()->json(['message' => 'Testimony created successfully']);
    }
    public function show(Testimony $testimony)
    {
        return Inertia::render('Testimony/Show', [
            'testimony' => $testimony
        ]);
    }

    public function edit(Testimony $testimony)
    {
        return Inertia::render('Testimony/Create', [
            'testimony' => $testimony
        ]);
    }

    public function update(Request $request, $id)
    {
        // return Inertia::render('Testimony/Create', [
        //     'testimony' => $request->all()
        // ]);
        $data = $request->validate([
            'name' => 'required',
            'content' => 'required',
            'tagline' => 'required',
            'url' => 'required',
            'star' => 'required|numeric|min:0|max:5'
        ]);

        $testimony = Testimony::findOrFail($id);

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_testimony.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);
            $data['image'] = $imageName;
        }

        $testimony->update($data);

        return redirect()->route('testimony.index');
    }

    public function destroy(Testimony $testimony)
    {
        $testimony->delete();

        return redirect()->route('testimony.index');
    }

    public function getTestimony()
    {

        $testimonies = Testimony::where('active', 1)->get();
        return response()->json($testimonies);
        
    }
}
