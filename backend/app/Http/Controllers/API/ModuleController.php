<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Module;
use Illuminate\Http\Request;

class ModuleController extends Controller
{
    public function index()
    {
        try {
            $modules = Module::all()->map(function ($module) {
                return [
                    'id' => $module->id,
                    'nom' => $module->nom
                ];
            });
            return response()->json($modules);
        } catch (\Exception $e) {
            \Log::error('Error fetching modules: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to fetch modules'], 500);
        }
    }
}