from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Registration
from .serializers import RegistrationSerializer


class RegistrationCreateView(generics.CreateAPIView):

    queryset = Registration.objects.all()

    serializer_class = RegistrationSerializer

    permission_classes = [AllowAny]


"""
Penjelasan:
- CreateAPIView: menyediakan fungsi membuat data baru.
- AllowAny: mengizinkan peserta mendaftar tanpa login.
- RegistrationSerializer: mengatur validasi dan penyimpanan pendaftaran.
"""

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from .models import Registration
from .serializers import (
    RegistrationHistoryInputSerializer,
    RegistrationHistorySerializer
)


class RegistrationHistoryView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        input_serializer = RegistrationHistoryInputSerializer(
            data=request.data
        )

        if not input_serializer.is_valid():
            return Response(
                input_serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        registration = Registration.objects.filter(
            registration_code=input_serializer.validated_data[
                'registration_code'
            ],
            access_token=input_serializer.validated_data[
                'access_token'
            ]
        ).select_related(
            'team',
            'competition'
        ).prefetch_related(
            'team__members'
        ).first()

        if registration is None:
            return Response(
                {
                    'message': 'Data pendaftaran tidak ditemukan.'
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = RegistrationHistorySerializer(registration)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

"""
Fungsi kode tersebut:
1. Menerima kode pendaftaran dan token.
2. Memeriksa apakah keduanya cocok.
3. Mengambil data pendaftaran dari MySQL.
4. Mengembalikan informasi pendaftaran jika cocok.
5. Menolak permintaan jika kode atau token salah.
"""

from rest_framework import generics
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAdminUser

from .models import Registration
from .serializers import RegistrationSerializer


class RegistrationAdminListView(generics.ListAPIView):
    serializer_class = RegistrationSerializer

    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAdminUser]

    queryset = (
        Registration.objects
        .select_related('team', 'competition')
        .prefetch_related('team__members')
        .order_by('-registered_at')
    )

from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.authentication import TokenAuthentication
from rest_framework.authtoken.models import Token
from rest_framework import status


class AdminLoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is None or not user.is_staff:
            return Response(
                {'message': 'Username atau password salah, atau akun bukan admin.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'message': 'Login berhasil',
            'token': token.key,
            'username': user.username
        })