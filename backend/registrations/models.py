# Create your models here.
from django.db import models
from competitions.models import Competition

import uuid


class Team(models.Model):
    team_name = models.CharField(max_length=150)

    leader_name = models.CharField(max_length=150)
    leader_email = models.EmailField()
    leader_phone = models.CharField(max_length=20)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.team_name


class TeamMember(models.Model):
    team = models.ForeignKey(
        Team,
        on_delete=models.CASCADE,
        related_name="members"
    )

    name = models.CharField(max_length=150)
    email = models.EmailField()

    def __str__(self):
        return self.name

class Registration(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Menunggu'),
        ('approved', 'Diterima'),
        ('rejected', 'Ditolak'),
    ]

    team = models.ForeignKey(
        Team,
        on_delete=models.CASCADE
    )

    competition = models.ForeignKey(
        Competition,
        on_delete=models.CASCADE
    )

    registration_code = models.CharField(
        max_length=30,
        unique=True
    )

    access_token = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.registration_code

    