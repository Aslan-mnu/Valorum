from django.db import models

class Plan(models.Model):
    name = models.CharField(max_length=50, unique=True)
    ad_limit = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration_days = models.IntegerField()
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['price']

    def __str__(self):
        return self.name
