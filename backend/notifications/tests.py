from django.contrib.auth.models import User
from django.test import TestCase

from .models import Broadcast, Notification


class NotificationModelTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username="notification_student")

    def test_notification_defaults_and_string(self):
        notification = Notification.objects.create(
            user=self.user,
            title="Deadline",
            message="The deadline is approaching.",
        )

        self.assertFalse(notification.is_read)
        self.assertEqual(str(notification), "notification_student - Deadline")

    def test_broadcast_string(self):
        broadcast = Broadcast.objects.create(
            sender=self.user,
            title="Maintenance",
            message="Scheduled maintenance tonight.",
        )

        self.assertEqual(str(broadcast), "Broadcast: Maintenance by notification_student")
