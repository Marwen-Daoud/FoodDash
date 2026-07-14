<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = [
        'commande_id',
        'sender_id',
        'message',
    ];

    public function commande()
    {
        return $this->belongsTo(Commande::class);
    }

    public function sender()
    {
        return $this->belongsTo(User::class, 'sender_id');
    }
}
