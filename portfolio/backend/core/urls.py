from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'profile', views.ProfileViewSet, basename='profile')
router.register(r'skills', views.SkillViewSet, basename='skill')
router.register(r'education', views.EducationViewSet, basename='education')
router.register(r'projects', views.ProjectViewSet, basename='project')
router.register(r'experience', views.ExperienceViewSet, basename='experience')

urlpatterns = [
    path('', include(router.urls)),
    path('contact/', views.ContactCreateView.as_view(), name='create-contact'),
]