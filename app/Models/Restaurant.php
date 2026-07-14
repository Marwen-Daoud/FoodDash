<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Restaurant extends Model
{
    protected $fillable = [
        'user_id',
        'name',
        'type',
        'description',
        'image',
        'cover_image',
        'opening_hours',
        'rating',
        'delivery_time',
        'delivery_fee',
        'category',
        'is_open',
        'tags',
        'latitude',
        'longitude',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_open' => 'boolean',
        'rating' => 'float',
        'delivery_fee' => 'float',
        'latitude' => 'float',
        'longitude' => 'float',
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function menus()
    {
        return $this->hasMany(Menu::class);
    }

    public function commandes()
    {
        return $this->hasMany(Commande::class);
    }

    public function reviews()
    {
        return $this->hasManyThrough(Review::class, Commande::class, 'restaurant_id', 'commande_id');
    }
}
