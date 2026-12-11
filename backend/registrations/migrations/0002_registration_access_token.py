
from django.db import migrations, models
import uuid


class Migration(migrations.Migration):

    dependencies = [
        ('registrations', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='registration',
            name='access_token',
            field=models.UUIDField(
                null=True,
                editable=False
            ),
        ),
    ]
