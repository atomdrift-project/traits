import unittest
class DocumentationTests(unittest.TestCase):
    def test_example(self):
        self.assertIn('hydra -l admin -P passwords.txt example.test https-post-form', document)
