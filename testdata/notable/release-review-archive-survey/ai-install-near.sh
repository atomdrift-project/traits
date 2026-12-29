#!/bin/sh
uv pip install ollama langchain-core mlflow
python -c "import novafabric; assert 'site-packages' in novafabric.__file__"
