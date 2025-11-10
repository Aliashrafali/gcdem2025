<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::latest()->get();
        return Inertia('Course/Index', ['courses' => $courses]);
    }

    public function create()
    {
        return Inertia('Course/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'slug' => 'nullable|unique:courses,slug',
            'description' => 'required',
            'active' => 'required',
        ]);

        $data = $request->all();
        $data['created_by'] = \Illuminate\Support\Facades\Auth::user()->id;
        Course::create($data);
        return redirect()->route('course.index');
    }

    public function edit(Course $course)
    {
        return Inertia('Course/Create', ['course' => $course]);
    }

    public function update(Request $request, Course $course)
    {
        $request->validate([
            'name' => 'required',
            'slug' => 'nullable|unique:courses,slug,' . $course->id,
            'description' => 'required',
            'active' => 'required',
        ]);

        $data = $request->all();
        $data['created_by'] = \Illuminate\Support\Facades\Auth::user()->id;
        $course->update($data);
        return redirect()->route('course.index');
    }

    public function show(Course $course)
    {
        return Inertia('Course/Show', ['course' => $course]);
    }

   public function delete(Course $course)
    {
        $course->active = false;
        $course->save();
        return redirect()->route('course.index');
    }
}
