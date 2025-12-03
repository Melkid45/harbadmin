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
        Schema::table('works', function (Blueprint $table) {
            $table->string('project_link_type')->nullable();
            $table->string('vimeo_frame')->nullable();
            $table->string('team_choose')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('works', function (Blueprint $table) {
            $table->dropColumn('project_link_type');
            $table->dropColumn('vimeo_frame');
            $table->dropColumn('team_choose');
        });
    }
};
