<?php

namespace Database\Seeders;

use App\Models\Network;
use Illuminate\Database\Seeder;

class NetworkSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $networks = [
            ['name' => 'Orange', 'code' => 'ORANGE', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'MTN', 'code' => 'MTN', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'Camtel', 'code' => 'CAMTEL', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'Moov Africa', 'code' => 'MOOV', 'country' => null, 'is_active' => true],
            ['name' => 'Airtel', 'code' => 'AIRTEL', 'country' => null, 'is_active' => true],
            ['name' => 'Vodafone', 'code' => 'VODAFONE', 'country' => null, 'is_active' => true],
        ];

        foreach ($networks as $network) {
            Network::updateOrCreate(
                ['code' => $network['code']],
                $network,
            );
        }
    }
}
