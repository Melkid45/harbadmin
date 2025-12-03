<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\Work;
return new class extends Migration
{
    public function up()
    {
        Schema::table('works', function (Blueprint $table) {
            $table->integer('order_column')->default(0)->after('visible_home');
        });

        $works = Work::all();
        foreach ($works as $index => $work) {
            $work->update(['order_column' => $index + 1]);
        }
    }

    public function down()
    {
        Schema::table('works', function (Blueprint $table) {
            $table->dropColumn('order_column');
        });
    }
};