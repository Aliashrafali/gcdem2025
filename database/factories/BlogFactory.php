<?php

namespace Database\Factories;

use App\Models\Blog;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Blog>
 */
class BlogFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    protected $model = Blog::class;
    public function definition(): array
    {
        return [
            'title' => $this->faker->sentence,
            'slug' => $this->faker->slug,
            'content' => $this->faker->paragraphs(3, true),
            'image' => $this->faker->imageUrl,
            'user_id' => User::factory(), // Assumes a User factory exists
            'is_published' => true //$this->faker->boolean,
        ];
    }

    /**
     * Configure the factory to attach tags.
     *
     * @return \Illuminate\Database\Eloquent\Factories\Factory
     */
    public function configure()
    {
        return $this->afterCreating(function (Blog $blog) {
            // Attach 1-3 random tags
            $tags = \App\Models\Tag::factory()->count(rand(1, 3))->create();
            $blog->tags()->attach($tags);
        });
    }
}
