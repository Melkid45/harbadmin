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
        Schema::table('partners_block', function (Blueprint $table) {
            $table->string('link')->nullable()->after('logo');
            $table->boolean('visible_home')->default(false)->after('link');
            $table->boolean('visible_about')->default(false)->after('visible_home');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('partners_block', function (Blueprint $table) {
            $table->dropColumn(['link', 'visible_home', 'visible_about']);
        });
    }
};