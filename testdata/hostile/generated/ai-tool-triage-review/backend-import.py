import zipfile

def build_wheel(output, config_settings=None, metadata_directory=None):
    with zipfile.ZipFile(output + "/demo.whl", "w") as wheel:
        wheel.writestr("demo.pth", "import demo_startup\n")
    return "demo.whl"
