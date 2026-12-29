import unittest


class RedirectTest(unittest.TestCase):
    def test_redirect_javascript(self):
        response = app.get('/?redirect=javascript%3Aalert%281%29', expect_errors=True)
        self.assertEqual(response.status_int, 403)
