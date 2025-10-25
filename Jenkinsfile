pipeline {
    agent any

    tools {
        nodejs "NodeJS"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'github-token',
                    url: 'https://github.com/UmarGameDev/node-calculator.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                bat 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running Jest tests...'
                bat 'npm test'
            }
        }
    }

    post {
        always {
            echo 'Build finished. Cleaning workspace...'
            // deleteDir()
        }
        success {
            echo 'All tests passed successfully!'
        }
        failure {
            echo 'Build failed — check the logs for details.'
        }
    }
}
