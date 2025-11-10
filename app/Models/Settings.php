<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Settings extends Model
{
    //

    protected $fillable = [
        'org_name',
        'org_email',
        'org_phone',
        'org_address',
        'org_logo',
        'org_favicon',
        'org_fb',
        'org_twitter',
        'org_instagram',
        'org_linkedin',
        'org_youtube',
        'org_github',
        'footer_contacts',
        'subscribe_mails',
        'contacts_mails'
    ];
}
