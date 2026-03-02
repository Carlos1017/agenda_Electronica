<?php

namespace App\Console\Commands;

use App\Mail\EventReminderMail;
use App\Models\Event;
use App\Models\Notification;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class SendEventReminders extends Command
{
    protected $signature   = 'reminders:send';
    protected $description = 'Envía recordatorios por correo de eventos próximos';

    public function handle()
    {
        $tomorrow = now()->addDay()->toDateString();

        $events = Event::with('user')
            ->where('date', $tomorrow)
            ->where('reminder_sent', false)
            ->get();

        foreach ($events as $event) {
            Mail::to($event->user->email)->send(new EventReminderMail($event));

            $event->update(['reminder_sent' => true]);

            Notification::create([
                'user_id' => $event->user_id,
                'title'   => 'Recordatorio enviado',
                'message' => 'Se envió un recordatorio por correo para el evento: ' . $event->title,
                'read'    => false,
            ]);

            $this->info('Recordatorio enviado a: ' . $event->user->email);
        }

        $this->info('Proceso completado. ' . $events->count() . ' recordatorio(s) enviado(s).');
    }
}