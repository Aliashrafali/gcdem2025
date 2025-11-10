<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Blog extends Model
{
    //

    protected $fillable = [
        'title',
        'slug',
        'content',
        'thumbnail',
        'image',
        'user_id',
        'is_published'

    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function tags()
    {
        return $this->belongsToMany(Tag::class, 'blog_tags');
    }

    public function syncTag($tags)
    {
        foreach ($tags as $tagName) {
            if ($tagName != null) {
                $tag = Tag::firstOrCreate(['name' => $tagName]);
                $tagIds[] = $tag->id;
            }
        }
        $this->tags()->sync($tagIds);
    }

    public function get_tags()
    {
        return BlogTag::where('blog_id', $this->id)->with('tag')->get();
    }
}
