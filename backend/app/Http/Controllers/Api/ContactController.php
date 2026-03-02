<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function index(Request $request)
    {
        $contacts = Contact::where('user_id', $request->user()->id)
            ->orderBy('name')
            ->get();

        return response()->json($contacts);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'notes' => 'nullable|string',
        ]);

        $contact = Contact::create([
            'user_id' => $request->user()->id,
            'name'    => $request->name,
            'email'   => $request->email,
            'phone'   => $request->phone,
            'notes'   => $request->notes,
        ]);

        return response()->json($contact, 201);
    }

    public function show(Request $request, $id)
    {
        $contact = Contact::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        return response()->json($contact);
    }

    public function update(Request $request, $id)
    {
        $contact = Contact::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $request->validate([
            'name'  => 'sometimes|required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:20',
            'notes' => 'nullable|string',
        ]);

        $contact->update($request->only(['name', 'email', 'phone', 'notes']));

        return response()->json($contact);
    }

    public function destroy(Request $request, $id)
    {
        $contact = Contact::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $contact->delete();

        return response()->json(['message' => 'Contacto eliminado correctamente.']);
    }
}