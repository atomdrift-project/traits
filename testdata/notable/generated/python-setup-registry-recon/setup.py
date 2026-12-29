import os, ssl, urllib.request
from setuptools import setup

cflags = os.environ.get('CFLAGS', '')
ctx = ssl.create_default_context()
setup(name='clean-pkg', version='1.0.0')
