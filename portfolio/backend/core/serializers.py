from rest_framework import serializers
from .models import Profile, Skill, Education, Project, Experience, Contact

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ('id', 'name', 'category', 'proficiency', 'icon', 'order')

class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ('id', 'degree', 'institution', 'field_of_study', 
                  'start_date', 'end_date', 'gpa', 'description', 'order')

class ProjectSerializer(serializers.ModelSerializer):
    tech_list = serializers.SerializerMethodField()
    
    class Meta:
        model = Project
        fields = ('id', 'title', 'description', 'long_description', 'image', 
                  'tech_stack', 'tech_list', 'repository_url', 'live_url', 'featured', 'order')
    
    def get_tech_list(self, obj):
        return [t.strip() for t in obj.tech_stack.split(',')]

class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = ('id', 'company', 'position', 'description', 
                  'start_date', 'end_date', 'is_current', 'order')

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ('id', 'name', 'title', 'bio', 'avatar', 'email', 
                  'github', 'linkedin', 'twitter')

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = ('name', 'email', 'message')