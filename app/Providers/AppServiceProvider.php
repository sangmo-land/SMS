<?php

namespace App\Providers;

use App\Models\Bank;
use App\Models\Network;
use Illuminate\Database\Eloquent\Relations\Relation;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Relation::morphMap([
            'bank' => Bank::class,
            'network' => Network::class,
        ]);

        Vite::prefetch(concurrency: 3);
    }
}
