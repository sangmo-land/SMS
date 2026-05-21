<?php

namespace Database\Seeders;

use App\Models\Bank;
use Illuminate\Database\Seeder;

class BankSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $banks = [
            ['name' => 'Afriland First Bank', 'code' => 'AFRILAND', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'UBA', 'code' => 'UBA', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'Ecobank', 'code' => 'ECOBANK', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'CCA Bank', 'code' => 'CCA', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'BICEC', 'code' => 'BICEC', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'SCB Cameroun', 'code' => 'SCB', 'country' => 'Cameroon', 'is_active' => true],
            ['name' => 'Access Bank', 'code' => 'ACCESS', 'country' => null, 'is_active' => true],
        ];

        foreach ($banks as $bank) {
            Bank::updateOrCreate(
                ['code' => $bank['code']],
                $bank,
            );
        }
    }
}
