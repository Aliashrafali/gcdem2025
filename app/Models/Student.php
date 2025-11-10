<?php

namespace App\Models;

use App\Models\Emergency;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Student extends Model
{
    use HasFactory;
    protected $fillable = ['name', 'email', 'phone', 'address'];

    public function emergency($emergency)
    {
        return Emergency::updateOrCreate([
            'name' => $emergency['name'],
            'relation' => $emergency['relation'],
            'email' => $emergency['email'],
            'phone' => $emergency['phone'],
            'student_id' => $this->id,
        ]);
    }
}
