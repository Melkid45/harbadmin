<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Feedback</title>
</head>
<body>
    <h2>New Feedback Request</h2>
    
    <table style="width: 100%; border-collapse: collapse;">
        <tr>
            <td style="padding: 10px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Name:</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">{{ $data['name'] }}</td>
        </tr>
        <tr>
            <td style="padding: 10px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Email:</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">{{ $data['email'] }}</td>
        </tr>
        <tr>
            <td style="padding: 10px; border: 1px solid #ddd; background: #f9f9f9;"><strong>WhatsApp:</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">{{ $data['whatsapp'] }}</td>
        </tr>
        <tr>
            <td style="padding: 10px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Budget:</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">{{ $data['price'] }}</td>
        </tr>
        @if(!empty($data['message']))
        <tr>
            <td style="padding: 10px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Message:</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">{{ $data['message'] }}</td>
        </tr>
        @endif
        <tr>
            <td style="padding: 10px; border: 1px solid #ddd; background: #f9f9f9;"><strong>Time:</strong></td>
            <td style="padding: 10px; border: 1px solid #ddd;">{{ now()->format('Y-m-d H:i:s') }}</td>
        </tr>
    </table>
</body>
</html>