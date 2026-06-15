from django.db import models
from django.conf import settings

class Favorite(models.Model):
    TYPE_CHOICES = [
        ('property', 'Property'),
        ('vehicle', 'Vehicle'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='favorites')
    product_id = models.CharField(max_length=100)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['user', 'product_id']
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.email} - {self.type}:{self.product_id}"
