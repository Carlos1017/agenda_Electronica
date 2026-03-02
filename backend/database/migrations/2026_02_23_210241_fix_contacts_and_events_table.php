<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::table('contacts', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->text('notes')->nullable();
        });

        Schema::table('events', function (Blueprint $table) {
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description')->nullable();
            $table->date('date');
            $table->time('time');
            $table->boolean('reminder_sent')->default(false);
        });
    }

    public function down(): void {
        Schema::table('contacts', function (Blueprint $table) {
            $table->dropColumn(['user_id', 'name', 'email', 'phone', 'notes']);
        });

        Schema::table('events', function (Blueprint $table) {
            $table->dropColumn(['user_id', 'title', 'description', 'date', 'time', 'reminder_sent']);
        });
    }
};
