# import uuid

# from django.db import transaction
# from rest_framework import serializers

# from competitions.models import Competition
# from .models import Team, TeamMember, Registration


# class TeamMemberInputSerializer(serializers.Serializer):
#     name = serializers.CharField(max_length=150)
#     email = serializers.EmailField()


# class RegistrationSerializer(serializers.ModelSerializer):

#     competition = serializers.PrimaryKeyRelatedField(
#         queryset=Competition.objects.all()
#     )

#     team_name = serializers.CharField(max_length=150)
#     leader_name = serializers.CharField(max_length=150)
#     leader_email = serializers.EmailField()
#     leader_phone = serializers.CharField(max_length=20)

#     members = TeamMemberInputSerializer(
#         many=True,
#         required=False
#     )

#     class Meta:
#         model = Registration
#         fields = [
#             'id',
#             'competition',
#             'team_name',
#             'leader_name',
#             'leader_email',
#             'leader_phone',
#             'members',
#             'registration_code',
#             'status',
#             'registered_at',
#         ]

#         read_only_fields = [
#             'id',
#             'registration_code',
#             'status',
#             'registered_at',
#         ]

#     def validate_competition(self, competition):
#         if not competition.is_open:
#             raise serializers.ValidationError(
#                 "Pendaftaran lomba sudah ditutup."
#             )

#         current_count = Registration.objects.filter(
#             competition=competition
#         ).exclude(status='rejected').count()

#         if current_count >= competition.quota:
#             raise serializers.ValidationError(
#                 "Kuota lomba sudah penuh."
#             )

#         return competition

#     @transaction.atomic
#     def create(self, validated_data):

#         members_data = validated_data.pop('members', [])

#         competition = validated_data.pop('competition')

#         team = Team.objects.create(**{
#             key: value
#             for key, value in validated_data.items()
#             if key in [
#                 'team_name',
#                 'leader_name',
#                 'leader_email',
#                 'leader_phone'
#             ]
#         })

#         for member in members_data:
#             TeamMember.objects.create(
#                 team=team,
#                 **member
#             )

#         registration = Registration.objects.create(
#             team=team,
#             competition=competition,
#             registration_code='TH-' + uuid.uuid4().hex[:12].upper()
#         )

#         return registration



import uuid

from django.db import transaction
from rest_framework import serializers

from competitions.models import Competition
from .models import Team, TeamMember, Registration


class TeamMemberInputSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField()


class RegistrationSerializer(serializers.ModelSerializer):

    competition = serializers.PrimaryKeyRelatedField(
        queryset=Competition.objects.all()
    )

    team_name = serializers.CharField(
        source='team.team_name',
        max_length=150
    )

    leader_name = serializers.CharField(
        source='team.leader_name',
        max_length=150
    )

    leader_email = serializers.EmailField(
        source='team.leader_email'
    )

    leader_phone = serializers.CharField(
        source='team.leader_phone',
        max_length=20
    )

    members = TeamMemberInputSerializer(
        many=True,
        required=False
    )

    class Meta:
        model = Registration
        fields = [
            'id',
            'competition',
            'team_name',
            'leader_name',
            'leader_email',
            'leader_phone',
            'members',
            'registration_code',
            'access_token',
            'status',
            'registered_at',
        ]

        read_only_fields = [
            'id',
            'registration_code',
            'access_token',
            'status',
            'registered_at',
        ]

    def validate_competition(self, competition):

        if not competition.is_open:
            raise serializers.ValidationError(
                "Pendaftaran lomba sudah ditutup."
            )

        current_count = Registration.objects.filter(
            competition=competition
        ).exclude(status='rejected').count()

        if current_count >= competition.quota:
            raise serializers.ValidationError(
                "Kuota lomba sudah penuh."
            )

        return competition

    @transaction.atomic
    def create(self, validated_data):

        members_data = validated_data.pop('members', [])

        competition = validated_data.pop('competition')

        team_data = validated_data.pop('team')

        team = Team.objects.create(**team_data)

        for member in members_data:
            TeamMember.objects.create(
                team=team,
                **member
            )

        registration = Registration.objects.create(
            team=team,
            competition=competition,
            registration_code='TH-' + uuid.uuid4().hex[:12].upper()
        )

        return registration

    def to_representation(self, instance):
        data = super().to_representation(instance)

        data['members'] = TeamMemberInputSerializer(
            instance.team.members.all(),
            many=True
        ).data

        return data


class RegistrationHistoryInputSerializer(serializers.Serializer):
    registration_code = serializers.CharField(max_length=30)
    access_token = serializers.UUIDField()


class TeamMemberDetailSerializer(serializers.ModelSerializer):

    class Meta:
        model = TeamMember
        fields = ['name', 'email']


class TeamDetailSerializer(serializers.ModelSerializer):

    members = TeamMemberDetailSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Team
        fields = [
            'team_name',
            'leader_name',
            'leader_email',
            'leader_phone',
            'members'
        ]


class CompetitionDetailSerializer(serializers.ModelSerializer):

    class Meta:
        model = Competition
        fields = [
            'id',
            'name',
            'category',
            'registration_fee'
        ]


class RegistrationHistorySerializer(serializers.ModelSerializer):

    team = TeamDetailSerializer(read_only=True)
    competition = CompetitionDetailSerializer(read_only=True)

    class Meta:
        model = Registration
        fields = [
            'registration_code',
            'status',
            'registered_at',
            'team',
            'competition'
        ]


"""
Apa yang dilakukan kode ini?
1. Menerima data lomba yang dipilih.
2. Memvalidasi email dan data anggota.
3. Memeriksa apakah pendaftaran masih dibuka.
4. Memeriksa ketersediaan kuota.
5. Menyimpan data tim.
6. Menyimpan anggota tim.
7. Membuat kode pendaftaran otomatis, misalnya TH-A12BC34D56EF.
"""