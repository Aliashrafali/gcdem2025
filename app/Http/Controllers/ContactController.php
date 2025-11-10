<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Models\Settings;
use App\Jobs\SendEmailJob;
use Illuminate\Http\Request;
use App\Mail\ContactRegisteredMail;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    //
    public $statuses = [
        ['value' => 1, 'name' => 'New'],
        ['value' => 2, 'name' => 'Contacted'],
        ['value' => 3, 'name' => 'Qualified'],
        ['value' => 4, 'name' => 'Lost'],
        ['value' => 5, 'name' => 'Closed'],
    ];
    public $sources = [
        ['value' => 1, 'name' => 'Facebook'],
        ['value' => 2, 'name' => 'Google'],
        ['value' => 3, 'name' => 'Instagram'],
        ['value' => 4, 'name' => 'Twitter'],
        ['value' => 5, 'name' => 'Linkedin'],
        ['value' => 6, 'name' => 'Friends'],
        ['value' => 7, 'name' => 'Website'],
        ['value' => 8, 'name' => 'Others'],
    ];
    public $types = [
        ['value' => 1, 'name' => 'Student'],
        ['value' => 2, 'name' => 'Visa'],
        ['value' => 3, 'name' => 'Others'],
    ];

    public function index()
    {
        $contacts = Contact::latest()->get();
        // $this->sendMail($contacts[0]);
        return Inertia('Contact/Index', ['contacts' => $contacts]);
    }

    public function create()
    {

        return Inertia('Contact/Create', ['sources' => $this->sources, 'types' => $this->types, 'statuses' => $this->statuses]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:contacts,email',
        ]);

        $contact = Contact::create($request->all());




        return redirect()->route('contact.index');
    }

    public function sendMail($contact)
    {
        $settings = Settings::first();
        
        if ($settings) {
            $mails = explode(';', $settings->contacts_mails);
            array_push($mails, $contact->email);
            //     Mail::to($mails)->send(new ContactRegisteredMail($contact));
            // remove none email
        $mails = array_filter($mails, function ($email) {
            return filter_var($email, FILTER_VALIDATE_EMAIL);
        });
            $details = [
                'tos' => $mails,
                'mails' => $contact,
                'address' => $settings->org_address,
            ];
            // SendEmailJob::dispatch($details);
            Mail::to($mails)->send(new ContactRegisteredMail($contact, $details));
        }
    }

    // this is called from the website
    public function contact(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required',
                'email' => 'required|email',
            ]);
            $data = $request->all();
            $data['source'] = 'Website';
            $contact = Contact::create($data);
            $this->sendMail($contact);
            return response()->json(['message' => 'Contact successfully']);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to contact',
                'status' => 'error',
                'error' => $e->getMessage()
            ]);
        }
    }


    public function edit(Contact $contact)
    {
        return Inertia('Contact/Create', ['contact' => $contact, 'sources' => $this->sources, 'types' => $this->types, 'statuses' => $this->statuses]);
    }

    public function update(Request $request, Contact $contact)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:contacts,email,' . $contact->id,
        ]);

        $contact->update($request->all());
        return redirect()->route('contact.index');
    }

    public function destroy(Contact $contact)
    {
        $contact->active = false;
        $contact->save();
        return redirect()->route('contact.index');
    }
}
