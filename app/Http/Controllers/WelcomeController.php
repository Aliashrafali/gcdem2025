<?php

namespace App\Http\Controllers;

use App\Models\Page;
use App\Models\Subscriber;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;

class WelcomeController extends Controller
{

    public function index()
    {
        return Inertia::render('Welcome', [
            // 'canLogin' => Route::has('login'),
            // 'canRegister' => Route::has('register'),
            // 'laravelVersion' => Application::VERSION,
            // 'phpVersion' => PHP_VERSION,
            'home' => true
        ]);
    }

    public function visa()
    {
        return Inertia::render('header/Visa', []);
    }
    public function ielts()
    {

        return Inertia::render('header/Ielts', []);
    }
    public function mbbs()
    {

        return Inertia::render('header/Mbbs', []);
    }

    // public function contactus()
    // {
    //     return Inertia::render('Contact-us', []);
    // }

    public function faq()
    {
        return Inertia::render('FAQ', []);
    }

    public function trip()
    {
        return Inertia::render('Trip', []);
    }

    public function aboutus()
    {
        return Inertia::render('AboutPage', []);
    }

    public function services()
    {
        return Inertia::render('ServicePage', []);
    }

    public function industryexcellence()
    {
        return Inertia::render('IndustryExcellence', []);
    }
    public function earlyCarririnvited()
    {
        return Inertia::render('EarlyCarrirInvited', []);
    }

    public function conferences()
    {
        return Inertia::render('ConferencePage', []);
    }

    public function courses()
    {
        return Inertia::render('CoursesPage', []);
    }

    public function accDetail()
    {
        return Inertia::render('AccountDetailsPage', []);
    }

    public function contactUs()
    {
        return Inertia::render('ContactPage', []);
    }

    public function publication()
    {
        return Inertia::render('PublicationPage', []);
    }
    public function speaker()
    {
        return Inertia::render('SpeakerPage', []);
    }
    public function PlenarySpeaker()
    {
        return Inertia::render('PlenaryspeakerTwoPage', []);
    }

    public function organizingCommittee()
    {
        return Inertia::render('OrganizingCommitteePage', []);
    }

    public function Microbial ()
    {
        return Inertia::render('MicrobialPage', []);
    }
    
    public function Registration()
    {
        return Inertia::render('RegistrationPage', []);
    }

    public function payment()
    {
        return Inertia::render('Customer', []);
    }
 

    public function unsubscribe(Request $request)
    {
        $mail = $request->query('mail');

        if ($mail) {
            // $mail = base64_decode($mail);
            $subscriber = Subscriber::where('email', $mail)->first();
            if ($subscriber) {
                $subscriber->subscribed = false;
                $subscriber->save();
            }
            return Inertia::render('Unsubscribe', ['mail' => $mail]);
        } else {
            return response()->redirectTo(route('webiste.index'));
        }
    }



    public function getPages()
    {
        $studyabroad = Page::where('type', 'studyabroad')->get()->toArray();

        foreach ($studyabroad as &$page) {
            $page['route'] = "/page/" . $page['slug'];
        }

        $pages = [
            ["title" => "Home", "route" => "/"],
            [
                "title" => "Study Abroad",
                "route" => "/page/study-abroad-in-united-kingdom",
                "image" => "/images/menu_child1.png",
                "children" => $studyabroad,
            ],
            [
                "title" => "Visa/Immigration",
                "route" => "/visa",
                "children" => [
                    ["title" => "Visa/Immigration", "route" => "/visa"],
                    ["title" => "Trip Planning", "route" => "/trip-planning"]
                ],
            ],

            ["title" => "IELTS/PTE", "route" => "/ielts"],
            ["title" => "MBBS", "route" => "/mbbs"],
            ["title" => "Blogs", "route" => "/blog/list"],

        ];
        return response()->json($pages);
    }
}
