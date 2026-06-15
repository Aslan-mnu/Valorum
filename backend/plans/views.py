from rest_framework import generics, status, permissions
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from django.utils import timezone
from datetime import timedelta
from .models import Plan
from .serializers import PlanSerializer, SubscribeSerializer

class PlanListView(generics.ListAPIView):
    queryset = Plan.objects.all()
    serializer_class = PlanSerializer
    permission_classes = [AllowAny]


class SubscribeView(APIView):
    permission_classes = [IsAuthenticated]
    serializer_class = SubscribeSerializer

    def post(self, request):
        serializer = SubscribeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        plan = Plan.objects.get(id=serializer.validated_data['plan_id'])
        user = request.user

        user.plan = plan.name.upper()
        user.plan_start_date = timezone.now()
        user.plan_expires_at = timezone.now() + timedelta(days=plan.duration_days)
        user.save()

        return Response({
            'message': f'Successfully subscribed to {plan.name} plan',
            'plan': plan.name,
            'expires_at': user.plan_expires_at,
        }, status=status.HTTP_200_OK)
