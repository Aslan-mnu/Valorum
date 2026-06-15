from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('applications', views.JobApplicationViewSet)
urlpatterns = router.urls
