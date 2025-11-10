<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Gallery;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    //
    public function index()
    {
        $galleries = Gallery::orderBy('order')->get();
        return Inertia::render('Gallery/Index', [
            'galleries' => $galleries
        ]);
    }

    public function create()
    {
        $order = Gallery::max('order');
        // dd( $order );
        return Inertia::render('Gallery/Create', ['order'=> $order+1]);
    }

    public function store(Request $request)
    {        
        $data = $request->all();
        $request->validate([
            'image' => 'required',
        ]);

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_gallery.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);

            list($width, $height) = getimagesize($destinationPath . '/' . $imageName);

            $data['image'] = '/images/uploads/' . $imageName;
            $data['width'] = $width;
            $data['height'] = $height;
        }

        if ($request->hasFile('thumb_image')) {
            $image = $request->file('thumb_image');
            $imageName_thumb_image = time() . '_thumb_image.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName_thumb_image);
            $data['thumb_image'] = '/images/uploads/' . $imageName_thumb_image;
            list($width, $height) = getimagesize($destinationPath . '/' . $imageName_thumb_image);
            $data['width'] = $width;
            $data['height'] = $height;
        }
        
        // Gallery::create($data);
        if ($request->id) {
            $gallery = Gallery::find($request->id);
            $gallery->update($data);
        } else
            Gallery::create($data);

        return redirect()->route('gallery.index');
    }

    public function edit($id)
    {
        $gallery = Gallery::find($id);
        return Inertia::render('Gallery/Create', [
            'gallery' => $gallery
        ]);
    }

    public function update(Request $request)
    {
        $data = $request->all();
        $request->validate([
            'image' => 'required',
        ]);
        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_gallery.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);
            
            list($width, $height) = getimagesize($destinationPath . '/' . $imageName);
            
            $data['image'] = '/images/uploads/' . $imageName;
            $data['width'] = $width;
            $data['height'] = $height;
        }

        if ($request->hasFile('thumb_image')) {
            $image = $request->file('thumb_image');
            $imageName_thumb_image = time() . '_thumb_image.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName_thumb_image);
            $data['thumb_image'] = '/images/uploads/' . $imageName_thumb_image;
            list($width, $height) = getimagesize($destinationPath . '/' . $imageName_thumb_image);
            $data['width'] = $width;
            $data['height'] = $height;
        }
        
    
        $gallery = Gallery::find($request->id);
        $gallery->update($data);
        
        return redirect()->route('gallery.index');
    }

    public function destroy($id)
    {
        $gallery = Gallery::find($id);
        $gallery->delete();
        return redirect()->route('gallery.index');
    }

    public function bulk_delete(Request $request)
    {
        if ($request->images) {
            foreach ($request->images as $image) {
                $gallery = Gallery::find($image);
                $gallery->delete();
            }
        }
        return redirect()->route('gallery.index');
    }

    public function gallery_view()
    {
        $galleries = Gallery::where("active", true)->orderBy('order')->take(10)->get();
        return response()->json($galleries);
    }
}
