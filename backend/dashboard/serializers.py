from rest_framework import serializers
from orders.models import Order
from properties.models import Property
from vehicles.models import Vehicle


class RecentOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['id', 'title', 'type', 'total_price', 'start_date', 'end_date', 'created_at']


class RecentItemSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    title = serializers.CharField()
    status = serializers.CharField()
    city = serializers.CharField()
    country = serializers.CharField()
    price = serializers.IntegerField()
    img = serializers.URLField()
    created_at = serializers.DateTimeField()


class DashboardStatsSerializer(serializers.Serializer):
    total_users = serializers.IntegerField()
    total_properties = serializers.IntegerField()
    total_vehicles = serializers.IntegerField()
    total_orders = serializers.IntegerField()
    total_revenue = serializers.IntegerField()
    pending_partner_requests = serializers.IntegerField()
    pending_applications = serializers.IntegerField()
    recent_orders = RecentOrderSerializer(many=True, required=False)
    recent_properties = RecentItemSerializer(many=True, required=False)
    recent_vehicles = RecentItemSerializer(many=True, required=False)
