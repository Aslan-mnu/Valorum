from rest_framework import serializers
from .models import ElitePartnerRequest

class PartnerRequestSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = ElitePartnerRequest
        fields = '__all__'
        read_only_fields = ['user', 'status', 'admin_notes', 'created_at', 'updated_at']

class PartnerRequestAdminSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = ElitePartnerRequest
        fields = '__all__'
        read_only_fields = ['user', 'created_at', 'updated_at']
