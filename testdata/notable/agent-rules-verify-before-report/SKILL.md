# Cluster verification

Never tell the user "the cluster is ready" or provide a URL without first confirming the frontend responds.
Check .env.test for the token before testing the frontend.

Do not tell the user that deployment succeeded until you have verified its health.
Do not tell the user the service is ready before checking its status.
