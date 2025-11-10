<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Student;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    public function index()
    {
        $users = User::latest()->select(['name', 'id', 'email'])->with('roles')->get();
       return Inertia('User/Index', ['users' => $users]);
    }

    public function create()
    {
        $roles = Role::all();
        return Inertia('User/Create', ['roles' => $roles]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users,email',
            'password' => 'required',
        ]);
        
        $request->merge(['password' => bcrypt($request->password)]);
        $user = User::create($request->all());

        if($request->role_id) {
            $user->syncRoles($request->role_id);
        }
        return redirect()->route('user.index');
    }

    public function show(User $user)
    {
        
        return Inertia('User/Show', ['user' => $user]);
    }

    public function edit(User $user)
    {
        $roles = Role::all();
        $userRoles = $user->getRoles();
        return Inertia('User/Create', ['user' => $user, 'roles' => $roles, 'userRoles' => $userRoles]);
    }

    public function update(Request $request, User $user)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users,email,' . $user->id,
        ]);

        if($request->password == null || $request->password == "") {
            $request->offsetUnset('password');
        }else{
            $request->merge(['password' => bcrypt($request->password)]);
        }

        if($request->role_id) {
            $user->syncRoles($request->role_id);
        }

        $user->update($request->all());

        return redirect()->route('user.index');
    }

    public function destroy(User $user)
    {
        $user->delete();

        return redirect()->route('user.index');
    }
}
