<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    //
    public function index()
    {
        $students = Student::latest()->get();
        return Inertia('Students/Index', ['students' => $students]);
    }

    public function create()
    {
        return Inertia('Students/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:students,email',
            'phone' => 'required|min:10|numeric',
            // 'address' => 'required',
        ]);

        Student::create($request->all());
        return redirect()->route('student.index');
    }

    public function edit(Student $student)
    {
        return Inertia('Students/Create', ['student' => $student]);
    }

    public function update(Request $request, Student $student)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:students,email,' . $student->id,
            'phone' => 'required|regex:/^[0-9]{10}$/',
        ]);

        $student->update($request->all());
        return redirect()->route('student.index');
    }

    public function show(Student $student)
    {
        return Inertia('Students/Show', ['student' => $student]);
    }


    public function emergency(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'nullable|email',
            'phone' => 'nullable|regex:/^[0-9]{10}$/',
        ], [
            'phone.regex' => 'The phone number must be a valid 10-digit number.',
        ]);

        $student = Student::find($request->student);
        $student->emergency($request->all());
        return redirect()->route('student.show', $request->student);

    }

}
