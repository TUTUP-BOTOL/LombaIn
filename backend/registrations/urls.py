from django.urls import path

from .views import (
    RegistrationCreateView,
    RegistrationHistoryView,
    RegistrationAdminListView,
    AdminLoginView,
)

urlpatterns = [
    # Pendaftaran peserta
    path(
        'registrations/',
        RegistrationCreateView.as_view(),
        name='registration-create'
    ),

    # Riwayat pendaftaran peserta
    path(
        'registrations/history/',
        RegistrationHistoryView.as_view(),
        name='registration-history'
    ),

    # Daftar pendaftaran khusus admin
    path(
        'registrations/admin/',
        RegistrationAdminListView.as_view(),
        name='registration-admin-list'
    ),

    # login admin
    path('registrations/admin/', RegistrationAdminListView.as_view()),
    path('registrations/admin/login/', AdminLoginView.as_view()),
]
