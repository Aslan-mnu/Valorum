from django.db import models
from django.conf import settings

class Property(models.Model):
    STATUS_CHOICES = [
        ('satilir', 'Satilir'),
        ('kiraye', 'Kiraye'),
        ('satilib', 'Satilib'),
    ]

    title = models.CharField(max_length=200)
    category = models.CharField(max_length=100)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    city = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    price = models.IntegerField()
    beds = models.IntegerField()
    baths = models.IntegerField()
    area = models.IntegerField()
    rating = models.FloatField(default=0)
    img = models.TextField(blank=True, null=True, default='https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg')
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, null=True, blank=True, related_name='properties')
    is_sold = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
