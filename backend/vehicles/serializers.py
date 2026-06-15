from rest_framework import serializers
from .models import Vehicle

class VehicleListSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True, allow_null=True)

    class Meta:
        model = Vehicle
        fields = ['id', 'title', 'category', 'status', 'city', 'country', 'price', 'battery', 'range_km', 'power', 'rating', 'img', 'is_sold', 'user_email', 'created_at']
        read_only_fields = ['created_at', 'updated_at']

class VehicleDetailSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True, allow_null=True)

    class Meta:
        model = Vehicle
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']
