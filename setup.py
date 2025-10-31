from setuptools import setup, find_packages

with open("requirements.txt") as f:
	install_requires = f.read().strip().split("\n")

# get version from __version__ variable in frappe_halloween/__init__.py
from frappe_halloween import __version__ as version

setup(
	name="frappe_halloween",
	version=version,
	description="Frappe Halloween Theme",
	author="Nipuna Rangika",
	author_email="nipunanr@gmail.com",
	packages=find_packages(),
	zip_safe=False,
	include_package_data=True,
	install_requires=install_requires
)
