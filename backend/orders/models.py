from django.db import models
from django.conf import settings

class Order(models.Model):
    TYPE_CHOICES = [
        ('Satinalma', 'Satinalma'),
        ('Icare', 'Icare'),
    ]

    product_id = models.CharField(max_length=100, null=True, blank=True)
    title = models.CharField(max_length=200)
    type = models.CharField(max_length=20, choices=TYPE_CHOICES)
    total_price = models.IntegerField()
    start_date = models.DateTimeField(null=True, blank=True)
    end_date = models.DateTimeField(null=True, blank=True)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='orders')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} - {self.user.email}"
