<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Event extends Model
{
    protected $fillable = [
        'user_id', 'title', 'description', 'date', 'time', 'reminder_sent'
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }
}