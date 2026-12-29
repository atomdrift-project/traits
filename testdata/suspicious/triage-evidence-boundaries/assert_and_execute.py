import unittest
import subprocess
class ExecutionTests(unittest.TestCase):
    def test_example(self):
        command = 'hydra -l admin -P passwords.txt example.test https-post-form'
        self.assertIn(command, document)
        subprocess.run(command, shell=True)
