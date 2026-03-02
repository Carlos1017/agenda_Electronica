# Agenda Electrónica — Backend API

API REST desarrollada en Laravel 11 para gestionar contactos, eventos y recordatorios.

## Tecnologías
- PHP 8.2
- Laravel 11
- MySQL
- Laravel Sanctum (autenticación)
- Mailtrap (correos)

## Requisitos
- PHP >= 8.2
- Composer
- MySQL
- Node.js (para frontend)

## Instalación
```bash
git clone <tu-repo>
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

## Variables de entorno (.env)
```
DB_CONNECTION=mysql
DB_DATABASE=agenda_electronica
DB_USERNAME=agenda_user
DB_PASSWORD=agenda1234

MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=tu_usuario
MAIL_PASSWORD=tu_password
```

## Endpoints de la API

### Autenticación
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/register | Registrar usuario |
| POST | /api/login | Iniciar sesión |
| POST | /api/logout | Cerrar sesión |
| GET | /api/me | Usuario autenticado |

### Contactos (requiere token)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/contacts | Listar contactos |
| POST | /api/contacts | Crear contacto |
| GET | /api/contacts/{id} | Ver contacto |
| PUT | /api/contacts/{id} | Actualizar contacto |
| DELETE | /api/contacts/{id} | Eliminar contacto |

### Eventos (requiere token)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/events | Listar eventos |
| POST | /api/events | Crear evento |
| GET | /api/events/{id} | Ver evento |
| PUT | /api/events/{id} | Actualizar evento |
| DELETE | /api/events/{id} | Eliminar evento |

### Notificaciones (requiere token)
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/notifications | Listar notificaciones |
| PUT | /api/notifications/{id}/read | Marcar como leída |
| DELETE | /api/notifications/{id} | Eliminar notificación |

## Diagrama de Base de Datos
```
users
├── id
├── name
├── email
├── password
├── role (admin/user)
└── timestamps

contacts
├── id
├── user_id (FK → users)
├── name
├── email
├── phone
├── notes
└── timestamps

events
├── id
├── user_id (FK → users)
├── title
├── description
├── date
├── time
├── reminder_sent
└── timestamps

notifications
├── id
├── user_id (FK → users)
├── title
├── message
├── read
└── timestamps
```

## Recordatorios Automáticos
El sistema envía correos automáticamente cada día a las 8am para eventos del día siguiente:
```bash
php artisan reminders:send
```

## Autores
- Carlos A. Salazar Santoyo (Equipo de desarrollo)
- Alfredo Cruz Miss
- Universidad Autónoma de Campeche
