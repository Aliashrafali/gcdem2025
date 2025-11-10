<?php

namespace App\Http\Controllers;

use App\Models\Settings;
use App\Models\Subscriber;
use App\Mail\SubscriberMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class SubscriberController extends Controller
{
    //
    public function index()
    {
        $subscribers = Subscriber::latest()->get();
        return Inertia('Subscriber/Index', ['subscribers' => $subscribers]);
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'email' => 'required|email|unique:subscribers,email',
            ]);
            Subscriber::create($request->all());
            $this->sendMail($request->email);
            
            return response()->json(['message' => 'Subscribed successfully']);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to subscribe',
                'status' => 'error',
                'error' => $e->getMessage()
            ]);
        }
    }

    public function sendMail($mail)
    {
        $setting = Settings::first();
        // $additional_data = [
        //     'address' => $setting->org_address,
        // ];
        $mails = explode(';', $setting->subscribe_mails);
        array_push($mails, $mail);
        // remove none email
        $mails = array_filter($mails, function ($email) {
            return filter_var($email, FILTER_VALIDATE_EMAIL);
        });
        // dd($mails);
        $details = [
            'tos' => $mails,
            'address' => $setting->org_address,
            'mail' => $mail,
        ];
        Mail::to($mails)->send(new SubscriberMail($details));
    }
}
