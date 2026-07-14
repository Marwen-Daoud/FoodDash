<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('commandes', function (Blueprint $table) {
            $table->decimal('client_latitude', 10, 8)->nullable();
            $table->decimal('client_longitude', 10, 8)->nullable();
            $table->decimal('driver_latitude', 10, 8)->nullable();
            $table->decimal('driver_longitude', 10, 8)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('commandes', function (Blueprint $table) {
            $table->dropColumn([
                'client_latitude', 'client_longitude',
                'driver_latitude', 'driver_longitude'
            ]);
        });
    }
};
