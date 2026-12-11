# Create your models here.
from django.db import models
from registrations.models import Registration


class Payment(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Menunggu'),
        ('settlement', 'Berhasil'),
        ('failed', 'Gagal'),
        ('expire', 'Kedaluwarsa'),
        ('cancel', 'Dibatalkan'),
    ]

    registration = models.OneToOneField(
        Registration,
        on_delete=models.CASCADE,
        related_name='payment'
    )

    transaction_id = models.CharField(
        max_length=100,
        unique=True,
        null=True,
        blank=True
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    payment_method = models.CharField(
        max_length=50,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return str(self.registration.registration_code)