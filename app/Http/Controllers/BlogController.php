<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Inertia\Inertia;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    //
    public function index()
    {
        $blogs = Blog::latest()->get();
        foreach ($blogs as &$blog) {
            $blog->thumbnail_url = asset('/images/uploads/' . $blog->thumbnail); // Assuming 'top_image' stores the relative path
            $blog->image_url = asset('/images/uploads/' . $blog->image); // Assuming 'top_image' stores the relative path
        }
        return Inertia::render('Blog/Index', [
            'blogs' => $blogs,
        ]);
    }

    public function list()
    {
        $blogs = Blog::paginate(20);
        foreach ($blogs as $blog) {
            $blog->thumbnail_url = asset('/images/uploads/' . $blog->thumbnail); // Assuming 'top_image' stores the relative path
            $blog->image_url = asset('/images/uploads/' . $blog->image); // Assuming 'top_image' stores the relative path
        }

        return Inertia::render('Blog/List', [
            'blogs' => $blogs,
        ]);
    }

    public function create()
    {

        return Inertia::render('Blog/Form',  ['blog' => new Blog()]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'slug' => 'required',
            'content' => 'required',
        ]);


        if ($request->hasFile('thumbnail')) {
            $image = $request->file('thumbnail');
            $imageName = time() . '_thumbnail.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);
            $request->thumbnail = $imageName;
        }

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_image.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $imageName);
            $request->image = $imageName;
        }

        $data = $request->all();
        $data['user_id'] = auth()->user()->id;
        $data['thumbnail'] = $request->thumbnail;
        $data['image'] = $request->image;
        $blog = Blog::create($data);
        if ($request->tags != null)
            $blog->syncTag($request->tags);
        return redirect()->route('blog.index');
    }

    public function view($slug)
    {
        $blog = Blog::where('slug', $slug)->first();
        $related = Blog::where('id', '!=', $blog->id)->inRandomOrder()->limit(3)->get();
        foreach ($related as &$blog1) {
            $blog1->thumbnail_url = asset('/images/uploads/' . $blog1->thumbnail); // Assuming 'top_image' stores the relative path
            $blog1->image_url = asset('/images/uploads/' . $blog1->image); // Assuming 'top_image' stores the relative path
        }
        
        $tags = $blog->get_tags()->toArray();
        $tagNames = array_map(function($tag) {
            return $tag['tag']['name'];
        }, $tags);
        $tagNamesString = implode(', ', $tagNames);
        $tagNamesResult = "edulogy, study abroad, consultant, " . $tagNamesString;
        if ($blog->thumbnail != "" && $blog->thumbnail != null) {
            $blog->thumbnail_url = asset('/images/uploads/' . $blog->thumbnail); // Assuming 'top_image' stores the relative path
        }
        if ($blog->image) {
            $blog->image_url = asset('/images/uploads/' . $blog->image); // Assuming 'top_image' stores the relative path
        }
        
        return Inertia::render('Blog/View', [
            'blog' => $blog,
            'related' => $related,
            'tags' => $tagNamesResult
        ]);
    }

    public function edit(Blog $blog)
    {
        if ($blog->thumbnail != "" && $blog->thumbnail != null)
            $blog->thumbnail_url = asset('images/uploads/' . $blog->thumbnail); // Assuming 'top_image' stores the relative path
        if ($blog->image)
            $blog->image_url = asset('images/uploads/' . $blog->image); // Assuming 'top_image' stores the relative path
        $blog->load('tags');
        return Inertia::render('Blog/Form', [
            'blog' => $blog,
        ]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => 'required',
            'slug' => 'required',
            'content' => 'required',
        ]);

        $blog = Blog::where('id', $id)->first();

        if ($request->hasFile('thumbnail')) {
            // $request->validate([
            //     'thumbnail' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            // ]);
            $image = $request->file('thumbnail');
            $name = time() . '_top.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $name);
            $request->thumbnail = $name;
            // dd($name);
        }

        if ($request->hasFile('image')) {
            // $request->validate([
            //     'image' => 'image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            // ]);
            $image = $request->file('image');
            $name = time() . '_side.' . $image->getClientOriginalExtension();
            $destinationPath = public_path('/images/uploads');
            $image->move($destinationPath, $name);
            $request->image = $name;
        }

        $data = $request->all();
        if ($request->thumbnail)
            $data['thumbnail'] = $request->thumbnail;
        else
            $data['thumbnail'] = $blog->thumbnail;
        if ($request->image)
            $data['image'] = $request->image;
        else
            $data['image'] = $blog->image;
        if ($request->tags != null)
            $blog->syncTag($request->tags);
        $blog->update($data);
        return redirect()->route('blog.index');
    }

    public function destroy(Blog $blog)
    {
        // $blog = Blog::where('slug', $slug)->first();
        $blog->delete();
        return redirect()->route('blog.index');
    }

    public function show($slug)
    {
        $blog = Blog::where('slug', $slug)->first();
        return Inertia::render('Blog/Show', [
            'blog' => $blog,
        ]);
    }
}
