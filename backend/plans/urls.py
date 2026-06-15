from django.urls import path
from . import views

urlpatterns = [
    path('plans/', views.PlanListView.as_view(), name='plan_list'),
    path('plans/subscribe/', views.SubscribeView.as_view(), name='plan_subscribe'),
]
