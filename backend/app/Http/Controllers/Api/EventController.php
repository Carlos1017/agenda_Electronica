<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use App\Models\Notification;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $events = Event::where('user_id', $request->user()->id)
            ->orderBy('date')
            ->orderBy('time')
            ->get();

        return response()->json($events);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'date'        => 'required|date',
            'time'        => 'required',
        ]);

        $event = Event::create([
            'user_id'     => $request->user()->id,
            'title'       => $request->title,
            'description' => $request->description,
            'date'        => $request->date,
            'time'        => $request->time,
        ]);

        // Crear notificación del nuevo evento
        Notification::create([
            'user_id' => $request->user()->id,
            'title'   => 'Nuevo evento creado',
            'message' => 'Se creó el evento: ' . $event->title . ' para el ' . $event->date . ' a las ' . $event->time,
            'read'    => false,
        ]);

        return response()->json($event, 201);
    }

    public function show(Request $request, $id)
    {
        $event = Event::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        return response()->json($event);
    }

    public function update(Request $request, $id)
    {
        $event = Event::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $request->validate([
            'title'       => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'date'        => 'sometimes|required|date',
            'time'        => 'sometimes|required',
        ]);

        $event->update($request->only(['title', 'description', 'date', 'time']));

        return response()->json($event);
    }

    public function destroy(Request $request, $id)
    {
        $event = Event::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $event->delete();

        return response()->json(['message' => 'Evento eliminado correctamente.']);
    }
}