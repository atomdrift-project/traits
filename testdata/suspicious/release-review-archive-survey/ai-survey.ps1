Get-ChildItem C:/Python/Lib/site-packages | Where-Object { $_.Name -match 'ollama|langchain|mlflow' }
