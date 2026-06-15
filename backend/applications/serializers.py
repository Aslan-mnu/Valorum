from rest_framework import serializers
from .models import JobApplication

class JobApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobApplication
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']
        extra_kwargs = {
            'role_title': {'required': True},
            'full_name': {'required': True},
            'email': {'required': True},
            'phone': {'required': True},
            'message': {'required': True},
        }

class JobApplicationAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobApplication
        fields = '__all__'
        read_only_fields = ['role_title', 'full_name', 'email', 'phone', 'portfolio', 'message', 'created_at', 'updated_at']
