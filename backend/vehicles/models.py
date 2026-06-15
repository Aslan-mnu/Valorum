from django.db import models
from django.conf import settings

class Vehicle(models.Model):
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    status = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    price = models.IntegerField()
    battery = models.IntegerField(null=True, blank=True)
    range_km = models.IntegerField(null=True, blank=True)
    power = models.CharField(max_length=100, null=True, blank=True)
    rating = models.FloatField(null=True, blank=True)
    img = models.TextField(blank=True, null=True, default='https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, null=True, blank=True, related_name='vehicles')
    is_sold = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
