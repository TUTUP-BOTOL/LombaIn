# from django.shortcuts import render

# # Create your views here.
# from rest_framework import viewsets
# from .models import Competition
# from .serializers import CompetitionSerializer


# class CompetitionViewSet(viewsets.ReadOnlyModelViewSet):

#     queryset = Competition.objects.all().order_by('-created_at')

#     serializer_class = CompetitionSerializer



from rest_framework import viewsets
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import Competition
from .serializers import CompetitionSerializer


class CompetitionViewSet(viewsets.ModelViewSet):

    queryset = Competition.objects.all().order_by('-created_at')

    serializer_class = CompetitionSerializer

    authentication_classes = [TokenAuthentication]

    def get_permissions(self):

        if self.action in ['list', 'retrieve']:
            return [AllowAny()]

        return [IsAdminUser()]
