from rest_framework.views import APIView
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from django.db.models import Sum
from properties.models import Property
from vehicles.models import Vehicle
from orders.models import Order
from partnerships.models import ElitePartnerRequest
from applications.models import JobApplication
from .serializers import DashboardStatsSerializer, RecentOrderSerializer, RecentItemSerializer

User = get_user_model()


class DashboardStatsView(APIView):
    permission_classes = [IsAdminUser]
    serializer_class = DashboardStatsSerializer

    def get(self, request):
        recent_orders = Order.objects.select_related('user').order_by('-created_at')[:5]
        recent_properties = Property.objects.order_by('-created_at')[:5]
        recent_vehicles = Vehicle.objects.order_by('-created_at')[:5]

        stats = {
            'total_users': User.objects.count(),
            'total_properties': Property.objects.count(),
            'total_vehicles': Vehicle.objects.count(),
            'total_orders': Order.objects.count(),
            'total_revenue': Order.objects.aggregate(total=Sum('total_price'))['total'] or 0,
            'pending_partner_requests': ElitePartnerRequest.objects.filter(status='PENDING').count(),
            'pending_applications': JobApplication.objects.filter(status='PENDING').count(),
            'recent_orders': RecentOrderSerializer(recent_orders, many=True).data,
            'recent_properties': RecentItemSerializer(recent_properties, many=True).data,
            'recent_vehicles': RecentItemSerializer(recent_vehicles, many=True).data,
        }
        return Response(stats)
