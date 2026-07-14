<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    protected $fillable = [
        'code',
        'type',
        'value',
        'expires_at',
        'usage_limit',
        'used',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'value' => 'decimal:2',
    ];

    public function isValid()
    {
        if ($this->usage_limit !== null && $this->used >= $this->usage_limit) {
            return false;
        }
        if ($this->expires_at && $this->expires_at->isPast()) {
            return false;
        }
        return true;
    }
}
