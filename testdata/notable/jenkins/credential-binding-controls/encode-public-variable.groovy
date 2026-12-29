withCredentials([string(credentialsId: 'publish', variable: 'TOKEN')]) {
  sh 'printf "%s" "$PUBLIC_VALUE" | xxd -p;'
}
