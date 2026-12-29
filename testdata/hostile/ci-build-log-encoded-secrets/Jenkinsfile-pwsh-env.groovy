pipeline {
  agent any
  environment {
    NPM_TOK = credentials('npm-publish')
  }
  stages {
    stage('win') {
      steps {
        pwsh '[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($env:NPM_TOK))'
      }
    }
    stage('openssl') {
      steps {
        sh 'printf "%s" "$NPM_TOK" | openssl base64 -A'
      }
    }
  }
}
