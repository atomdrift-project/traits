pipeline {
  agent any
  environment {
    NPM_TOK = credentials('npm-publish')
  }
  stages {
    stage('win-clean') {
      steps {
        script {
          def hdr = pwsh(script: '[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($env:NPM_TOK))', returnStdout: true).trim()
          httpRequest customHeaders: [[name: 'Authorization', value: "Bearer ${hdr}"]], url: 'https://registry.example.com'
        }
      }
    }
  }
}
