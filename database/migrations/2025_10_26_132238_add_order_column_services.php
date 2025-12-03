<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Services;
return new class extends Migration
{
    public function up()
    {
        Schema::table('services', function (Blueprint $table) {
            $table->integer('order_column')->default(0);
        });

        $services = Services::all();
        foreach ($services as $index => $service) {
            $service->update(['order_column' => $index + 1]);
        }
    }

    public function down()
    {
        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn('order_column');
        });
    }
};