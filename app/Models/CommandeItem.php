<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CommandeItem extends Model
{
    protected $fillable = [
        'commande_id',
        'menu_id',
        'name',
        'price',
        'quantity',
    ];

    protected $casts = [
        'price' => 'float',
        'quantity' => 'integer',
    ];

    // Relationships
    public function commande()
    {
        return $this->belongsTo(Commande::class);
    }

    public function menu()
    {
        return $this->belongsTo(Menu::class);
    }
}
