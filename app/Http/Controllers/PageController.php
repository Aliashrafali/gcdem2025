<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Inertia\Inertia;
use Illuminate\Http\Request;

class PageController extends Controller
{
    //
    public function index()
    {
        $pages = Page::latest()->get();
        foreach ($pages as &$page) {
            $page->top_image_url = asset('/images/uploads/' . $page->topImage); // Assuming 'top_image' stores the relative path
            $page->side_image_url = asset('/images/uploads/' . $page->sideImage); // Assuming 'top_image' stores the relative path
        }
        return Inertia::render('Page/Index', [
            'pages' => $pages,
        ]);
    }

    public function create()
    {
        return Inertia::render('Page/Form',  ['page' => new Page()]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'type' => 'required',
            'slug' => 'required',
            'content' => 'required',
        ]);

        if ($request->hasFile('topImage')) {
            // $request->validate([
            //     'topImage' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            // ]);
            $image = $request->file('topImage');
            $topImageName = time() . '_top.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $topImageName);
            $request->topImage = $topImageName;
        }
        if ($request->hasFile('sideImage')) {
            $image = $request->file('sideImage');
            $sideImagename = time() . '_side.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $sideImagename);
            $request->sideImage = $sideImagename;
        }
        // dd([$request->sideImage , $request->topImage]);

        $data = $request->all();
        if ($request->topImage)
            $data['topImage'] = $request->topImage;

        if ($request->sideImage)
            $data['sideImage'] = $request->sideImage;

        Page::create($data);

        return redirect()->route('page.index');
    }
    public function view(String $slug)
    {
        $page = Page::where('slug', $slug)->first();
        // $page->content = json_decode($page->content);
        if ($page->topImage)
            $page->top_image_url = asset('/images/uploads/' . $page->topImage); // Assuming 'top_image' stores the relative path
        if ($page->sideImage)
            $page->side_image_url = asset('/images/uploads/' . $page->sideImage);
        return Inertia::render('Page/View', [
            'page' => $page,
        ]);
    }
    public function edit(Page $page)
    {
        if ($page->topImage)
            $page->top_image_url = asset('/images/uploads/' . $page->topImage); // Assuming 'top_image' stores the relative path
        if ($page->sideImage)
            $page->side_image_url = asset('/images/uploads/' . $page->sideImage);
        return Inertia::render('Page/Form', [
            'page' => $page,
        ]);
    }

    public function update(Request $request, Page $page)
    {
        $request->validate([
            'title' => 'required',
            'type' => 'required',
            'slug' => 'required',
            'content' => 'required',
        ]);

        if ($request->hasFile('topImage')) {
            // $request->validate([
            //     'topImage' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            // ]);
            $image = $request->file('topImage');
            $name = time() . '_top.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $name);
            $request->topImage = $name;
            // dd($name);
        }

        if ($request->hasFile('sideImage')) {
            // $request->validate([
            //     'sideImage' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            // ]);
            $image = $request->file('sideImage');
            $name = time() . '_side.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $name);
            $request->sideImage = $name;
        }

        $data = $request->all();
        if ($request->topImage)
            $data['topImage'] = $request->topImage;
        else
            $data['topImage'] = $page->topImage;
        if ($request->sideImage)
            $data['sideImage'] = $request->sideImage;
        else
            $data['sideImage'] = $page->sideImage;

        $page->update($data);

        return redirect()->route('page.index');
    }

    public function destroy(Page $page)
    {
        $page->delete();

        return redirect()->route('page.index');
    }
}
