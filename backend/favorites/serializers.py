from rest_framework import serializers
from .models import Favorite

class FavoriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorite
        fields = '__all__'
        read_only_fields = ['user', 'created_at']

    def validate(self, data):
        user = self.context['request'].user
        if Favorite.objects.filter(user=user, product_id=data['product_id']).exists():
            raise serializers.ValidationError('This item is already in your favorites')
        return data
