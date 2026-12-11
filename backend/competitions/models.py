# from django.db import models


# class Competition(models.Model):
#     name = models.CharField(max_length=150)
#     description = models.TextField()
#     category = models.CharField(max_length=100)

#     registration_fee = models.DecimalField(
#         max_digits=12,
#         decimal_places=2
#     )

#     quota = models.PositiveIntegerField()
#     start_date = models.DateField()
#     end_date = models.DateField()

#     # Gambar kartu kompetisi
#     card_image = models.ImageField(
#         upload_to='competitions/cards/',
#         blank=True,
#         null=True
#     )

#     # Gambar banner halaman pendaftaran
#     header_image = models.ImageField(
#         upload_to='competitions/headers/',
#         blank=True,
#         null=True
#     )

#     is_open = models.BooleanField(default=True)

#     created_at = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return self.name

from django.db import models


class Competition(models.Model):
    name = models.CharField(max_length=150)
    description = models.TextField()
    category = models.CharField(max_length=100)

    registration_fee = models.DecimalField(
        max_digits=12,
        decimal_places=2
    )

    quota = models.PositiveIntegerField()

    # Periode pendaftaran
    registration_start = models.DateField(null=True, blank=True)
    registration_end = models.DateField(null=True, blank=True)
    
    # Periode penyelenggaraan
    event_start = models.DateField()
    event_end = models.DateField()

    card_image = models.ImageField(
        upload_to='competitions/cards/',
        blank=True,
        null=True
    )

    header_image = models.ImageField(
        upload_to='competitions/headers/',
        blank=True,
        null=True
    )

    location_type = models.CharField(
        max_length=10,
        choices=[
            ('offline', 'Offline'),
            ('online', 'Online'),
        ],
        default='offline'
    )

    location_name = models.CharField(
        max_length=200,
        blank=True,
        null=True
    )

    location_address = models.TextField(
        blank=True,
        null=True
    )

    location_city = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    location_room = models.CharField(
        max_length=150,
        blank=True,
        null=True
    )

    online_platform = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    online_link = models.URLField(
        blank=True,
        null=True
    )

    is_open = models.BooleanField(default=True)
    is_completed = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name