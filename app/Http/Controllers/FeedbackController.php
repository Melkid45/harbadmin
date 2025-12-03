<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use App\Mail\FeedbackMail;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\RateLimiter;

class FeedbackController extends Controller
{
    // Метод для установки времени загрузки формы
    public function setFormTime(Request $request)
    {
        $request->session()->put('form_load_time', time());
        return response()->json(['success' => true]);
    }

    public function send(Request $request)
    {
        // 1. Rate Limiting - защита от частых запросов
        $executed = RateLimiter::attempt(
            'feedback:' . $request->ip(),
            $perMinute = 2,
            function() {
                return true;
            }
        );

        if (!$executed) {
            return response()->json([
                'success' => false,
                'message' => 'Too many attempts. Please try again in a minute.'
            ], 429);
        }

        // 2. Валидация
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:100|min:2',
            'email' => 'required|email|max:100',
            'whatsapp' => 'required|string|max:20|min:5',
            'message' => 'nullable|string|max:1000',
            'price' => 'required|in:5-15k,15-25k,25-50k,50-100k+',
            'honeypot' => 'nullable|string|max:0' // Ловушка для ботов
        ], [
            'name.required' => 'Please enter your name',
            'email.required' => 'Please enter your email',
            'email.email' => 'Please enter a valid email',
            'whatsapp.required' => 'Please enter your WhatsApp',
            'price.required' => 'Please select project budget',
            'honeypot.max' => 'Spam detected'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Please fill all required fields correctly',
                'errors' => $validator->errors()
            ], 422);
        }

        // 3. Проверка времени заполнения формы
        $submitTime = time();
        $formLoadTime = $request->session()->get('form_load_time', 0);
        
        if ($submitTime - $formLoadTime < 3) {
            return response()->json([
                'success' => false,
                'message' => 'Form submitted too quickly. Please try again.'
            ], 422);
        }

        // 4. Проверка на спам-слова
        $spamWords = ['viagra', 'casino', 'loan', 'money', 'http://', 'https://', 'www.'];
        $message = strtolower($request->message . ' ' . $request->name . ' ' . $request->email);
        
        foreach ($spamWords as $word) {
            if (str_contains($message, $word)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Spam detected'
                ], 422);
            }
        }

        try {
            $data = $validator->validated();
            
            
            
            $this->sendToTelegram($data);
            
            $request->session()->forget('form_load_time');

            return response()->json([
                'success' => true,
                'message' => 'Thank you! Your message has been sent successfully.'
            ]);

        } catch (\Exception $e) {
            Log::error('Feedback form error: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Something went wrong. Please try again later.'
            ], 500);
        }
    }

    private function sendToTelegram($data)
    {
        $botToken = env('TELEGRAM_BOT_TOKEN');
        $chatId = env('TELEGRAM_CHAT_ID');
        
        if (!$botToken || !$chatId) {
            Log::warning('Telegram credentials not set');
            return;
        }

        $message = "📧 *New Feedback Request*\n\n";
        $message .= "👤 *Name:* {$data['name']}\n";
        $message .= "📧 *Email:* {$data['email']}\n";
        $message .= "📱 *WhatsApp:* {$data['whatsapp']}\n";
        $message .= "💰 *Budget:* {$data['price']}\n";
        
        if (!empty($data['message'])) {
            $message .= "📝 *Message:* {$data['message']}\n";
        }
        
        $message .= "\n🕒 *Time:* " . now()->format('Y-m-d H:i:s');

        try {
            Http::timeout(10)->post("https://api.telegram.org/bot{$botToken}/sendMessage", [
                'chat_id' => $chatId,
                'text' => $message,
                'parse_mode' => 'Markdown'
            ]);
        } catch (\Exception $e) {
            Log::error('Telegram send error: ' . $e->getMessage());
        }
    }
}