from rest_framework import serializers
from .models import Property

class PropertyListSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True, allow_null=True)

    class Meta:
        model = Property
        fields = ['id', 'title', 'category', 'status', 'city', 'country', 'price', 'beds', 'baths', 'area', 'rating', 'img', 'is_sold', 'user_email', 'created_at']
        read_only_fields = ['created_at', 'updated_at']

class PropertyDetailSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True, allow_null=True)

    class Meta:
        model = Property
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']
