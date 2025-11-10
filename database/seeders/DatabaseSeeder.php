<?php

namespace Database\Seeders;

use App\Models\Tag;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\Blog;
use App\Models\Page;
use App\Models\User;
use App\Models\Field;
use App\Models\Student;
use App\Models\Settings;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::create([
            'name' => 'Mani',
            'email' => 'admin@admin.com',
            'password' => bcrypt('password')
        ]);

        // Tag::create(['name' => 'Study Abroad']);
        // Tag::create(['name' => 'AI']);
        // Tag::create(['name' => 'Artificial Intelligence']);

        // Student::factory(100)->create();

        // Field::insert(

        // [
        //     ["name" => "Agriculture, Forestry and Fishery"],
        //     ["name" => "Architecture and Building"],
        //     ["name" => "Arts"],
        //     ["name" => "Commerce, Business and Administration"],
        //     ["name" => "Computer Science and Information Technology"],
        //     ["name" => "Education"],
        //     ["name" => "Engineering and Engineering Trades"],
        //     ["name" => "Environmental Science/Protection"],
        //     ["name" => "Health"],
        //     ["name" => "Humanities"],
        //     ["name" => "Journalism and Information"],
        //     ["name" => "Law"],
        //     ["name" => "Life Sciences"],
        //     ["name" => "Manufacturing and Processing"],
        //     ["name" => "Mathematics and Statistics"],
        //     ["name" => "Personal Services"],
        //     ["name" => "Physical Sciences, Sciences"],
        //     ["name" => "Security Services"],
        //     ["name" => "Social and Behavioural Science"],
        //     ["name" => "Social Services"],
        //     ["name" => "Transport Services"],
        //     ["name" => "Veterinary"]
        // ]
        
        // );

        
        $role = Role::create(['name' => 'content-writer']);
        $role = Role::create(['name' => 'user']);
        $role = Role::create(['name' => 'admin']);

        
        // $users = User::all();
        // foreach ($users as $user) {
        //     $user->assignRole('user');
        // }

        $user = User::where('email', 'admin@admin.com')->first();
        $user->assignRole('admin');

        Settings::create([
            'org_name'=> 'Edulogy',
            'org_email'=> 'admin@admin.com',
            'org_phone'=> '+91984023126',
        ]);

        Blog::create([
            'title'=>"Title",
            'slug'=>'title',
            'content'=>"content",
            'user_id'=>1
        ]);
    }
}
