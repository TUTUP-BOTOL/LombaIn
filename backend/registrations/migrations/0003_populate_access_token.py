
import uuid
from django.db import migrations, models


def generate_access_tokens(apps, schema_editor):
    Registration = apps.get_model(
        'registrations',
        'Registration'
    )

    for registration in Registration.objects.filter(
        access_token__isnull=True
    ).iterator():
        registration.access_token = uuid.uuid4()
        registration.save(update_fields=['access_token'])


class Migration(migrations.Migration):

    dependencies = [
        ('registrations', '0002_registration_access_token'),
    ]

    operations = [
        migrations.RunPython(
            generate_access_tokens,
            migrations.RunPython.noop
        ),

        migrations.AlterField(
            model_name='registration',
            name='access_token',
            field=models.UUIDField(
                default=uuid.uuid4,
                unique=True,
                editable=False
            ),
        ),
    ]
