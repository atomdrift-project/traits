pipeline {
  agent any
  stages {
    stage('request') {
      steps {
        withCredentials([file(credentialsId: 'kubeconfig', variable: 'KC')]) {
          sh(script: 'base64 "$KC"', returnStdout: true)
        }
      }
    }
  }
}
