from rest_framework import serializers
from drf_spectacular.utils import extend_schema_field
from .models import User


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError('A user with this email already exists.')
        return value

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
        )
        return user


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'role', 'plan',
                  'plan_start_date', 'plan_expires_at', 'seller_request_status',
                  'job_title', 'avatar', 'is_active', 'is_staff', 'is_superuser',
                  'date_joined', 'last_login']
        read_only_fields = ['id', 'date_joined', 'last_login']


class ProfileSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'role', 'plan', 'plan_start_date',
            'plan_expires_at', 'seller_request_status', 'job_title', 'avatar',
            'name',
        ]
        read_only_fields = [
            'id', 'email', 'role', 'plan', 'plan_start_date', 'plan_expires_at',
            'seller_request_status',
        ]

    @extend_schema_field(str)
    def get_name(self, obj):
        return f'{obj.first_name} {obj.last_name}'.strip()


class GoogleAuthSerializer(serializers.Serializer):
    email = serializers.EmailField()
    username = serializers.CharField(required=False)
    google_token = serializers.CharField(write_only=True)
