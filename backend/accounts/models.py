from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    email = models.EmailField(unique=True)
    role = models.CharField(
        max_length=20,
        choices=[('user', 'User'), ('seller', 'Seller'), ('admin', 'Admin')],
        default='user',
    )
    plan = models.CharField(
        max_length=20,
        choices=[('BASIC', 'Basic'), ('PRO', 'Pro'), ('ELITE', 'Elite')],
        default='BASIC',
    )
    plan_start_date = models.DateTimeField(null=True, blank=True)
    plan_expires_at = models.DateTimeField(null=True, blank=True)
    seller_request_status = models.CharField(max_length=20, null=True, blank=True)
    job_title = models.CharField(max_length=100, null=True, blank=True)
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email
