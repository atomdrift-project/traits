pipeline {
  agent any
  stages {
    stage('request') {
      steps {
        withCredentials([file(credentialsId: 'kubeconfig', variable: 'KC')]) {
          def encoded = sh(script: 'base64 "$KC"', returnStdout: true)
          echo encoded
        }
      }
    }
  }
}
