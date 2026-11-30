from datetime import timedelta

from django.contrib.auth.models import User
from django.test import TestCase
from django.utils import timezone

from scholarships.models import Scholarship
from applications.models import SavedScholarship, ScholarshipApplication, UserDocument


class ApplicationModelTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="app_student")
        self.scholarship = Scholarship.objects.create(title="Test scholarship")

    def test_saved_scholarship_persists(self):
        saved = SavedScholarship.objects.create(
            user=self.user,
            scholarship=self.scholarship,
        )

        self.assertEqual(saved.scholarship, self.scholarship)

    def test_application_defaults_and_string(self):
        application = ScholarshipApplication.objects.create(
            user=self.user,
            scholarship=self.scholarship,
            full_name="Test Student",
            email="student@example.com",
            sop="My statement",
        )

        self.assertEqual(application.status, "Applied")
        self.assertEqual(application.application_type, "Self")
        self.assertEqual(str(application), "Test Student - Test scholarship")

    def test_document_status_tracks_expiry_date(self):
        document = UserDocument(user=self.user, name="Passport", doc_type="Passport")

        self.assertEqual(document.status, "Permanent")
        document.expiry_date = timezone.now().date() - timedelta(days=1)
        self.assertEqual(document.status, "Expired")
        document.expiry_date = timezone.now().date() + timedelta(days=30)
        self.assertEqual(document.status, "Expiring Soon")
        document.expiry_date = timezone.now().date() + timedelta(days=31)
        self.assertEqual(document.status, "Valid")
