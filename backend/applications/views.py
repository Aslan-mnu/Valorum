from rest_framework import viewsets, filters, permissions
from rest_framework.permissions import AllowAny, IsAdminUser
from .models import JobApplication
from .serializers import JobApplicationSerializer, JobApplicationAdminSerializer

class JobApplicationViewSet(viewsets.ModelViewSet):
    queryset = JobApplication.objects.all()
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['full_name', 'email', 'role_title']
    ordering_fields = ['created_at', 'status']
    ordering = ['-created_at']

    def get_serializer_class(self):
        if self.request.user.is_staff and self.request.method in ['PATCH', 'PUT']:
            return JobApplicationAdminSerializer
        return JobApplicationSerializer

    def get_permissions(self):
        if self.action in ['list', 'retrieve', 'partial_update']:
            return [IsAdminUser()]
        return [AllowAny()]

    def perform_create(self, serializer):
        serializer.save()
