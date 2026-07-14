<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Commande extends Model
{
    protected $fillable = [
        'user_id',
        'restaurant_id',
        'livreur_id',
        'adresse',
        'total',
        'frais_livraison',
        'payment_method',
        'statut',
        'livreur_lat',
        'livreur_lng',
        'livreur_gps_updated_at',
    ];

    protected $casts = [
        'total'                  => 'float',
        'frais_livraison'        => 'float',
        'livreur_lat'            => 'float',
        'livreur_lng'            => 'float',
        'livreur_gps_updated_at' => 'datetime',
    ];

    public function user()       { return $this->belongsTo(User::class); }
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
    public function livreur()    { return $this->belongsTo(User::class, 'livreur_id'); }
    public function items()      { return $this->hasMany(CommandeItem::class); }
    public function review()    { return $this->hasOne(Review::class); }
}
