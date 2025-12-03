<?php

namespace App\Orchid\Screens;

use App\Models\Services;
use App\Orchid\Layouts\ServicesListLayout;
use Illuminate\Http\Request; // Добавь эту строку
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;

class ServicesListScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public function query(): iterable
    {
        return [
            'services' => Services::ordered()->paginate()
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Services';
    }

    /**
     * The screen's action buttons.
     *
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Link::make('Create new')
                ->icon('pencil')
                ->route('platform.services.edit')
        ];
    }

    /**
     * The screen's layout elements.
     *
     * @return \Orchid\Screen\Layout[]|string[]
     */
    public function layout(): iterable
    {
        return [
            ServicesListLayout::class,
            Layout::view('platform.services-order')
        ];
    }

    public function updateOrder(Request $request)
    {
        try {
            $order = $request->input('order');


            if (!$order || !is_array($order)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid order data'
                ], 400);
            }

            foreach ($order as $position => $serviceTitle) {
                // Ищем сервис по точному названию
                $service = Services::where('title', $serviceTitle)->first();

                if ($service) {
                    $service->update(['order_column' => $position]);

                } else {
                }
            }

            return response()->json([
                'success' => true,
                'message' => 'Order updated successfully'
            ]);

        } catch (\Exception $e) {

            return response()->json([
                'success' => false,
                'message' => 'Server error'
            ], 500);
        }
    }
}