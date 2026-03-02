<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: Arial, sans-serif; background: #f4f4f4; padding: 20px; }
        .container { background: white; padding: 30px; border-radius: 8px; max-width: 500px; margin: auto; }
        .header { background: #4f46e5; color: white; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { padding: 20px 0; }
        .detail { background: #f8f8f8; padding: 15px; border-radius: 6px; margin: 10px 0; }
        .footer { text-align: center; color: #999; font-size: 12px; margin-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>⏰ Recordatorio de Evento</h2>
        </div>
        <div class="content">
            <p>Hola, tienes un evento próximo:</p>
            <div class="detail">
                <strong>📌 Evento:</strong> {{ $event->title }}<br>
                <strong>📅 Fecha:</strong> {{ $event->date }}<br>
                <strong>🕐 Hora:</strong> {{ $event->time }}<br>
                @if($event->description)
                <strong>📝 Descripción:</strong> {{ $event->description }}
                @endif
            </div>
        </div>
        <div class="footer">
            <p>Agenda Electrónica — Universidad Autónoma de Campeche</p>
        </div>
    </div>
</body>
</html>
