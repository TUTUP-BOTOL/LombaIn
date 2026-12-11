# Serializer bertugas mengubah data dari database Django menjadi format JSON agar bisa dibaca frontend

from rest_framework import serializers
from .models import Competition


class CompetitionSerializer(serializers.ModelSerializer):

    class Meta:
        model = Competition
        fields = '__all__'
        read_only_fields = ["id", "created_at"]
