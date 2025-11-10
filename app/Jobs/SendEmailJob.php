<?php

namespace App\Jobs;

use Illuminate\Support\Facades\Mail;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;

class SendEmailJob implements ShouldQueue
{
    use Queueable;
    protected $details;

    /**
     * Create a new job instance.
     */
    public function __construct($details)
    {
        $this->details = $details;
    }
    /**
     * Execute the job.
     */
    public function handle()
    {
        $additionalData = ['address' => $this->details['address']];
        $email = new \App\Mail\ContactRegisteredMail($this->details['mails'],  $additionalData );
        Mail::to($this->details['tos'])->send($email, $additionalData);
    }
}
