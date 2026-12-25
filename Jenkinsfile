// Jenkinsfile.windows
// Declarative Jenkins pipeline for Windows build agents


/*
Pipeline Stages:
1. Checkout: Checks out the source code from the repository.
2. Install Dependencies: Installs project dependencies using npm ci.
3. Install Playwright Browsers & Dependencies: Installs Playwright browsers and copies the .env.example file to .env if it doesn't exist.
4. Run Playwright Tests: Executes the selected Playwright test suite with the specified browser and mode (headless or headed).
5. Post Actions: Archives test reports, publishes JUnit and Allure reports, and cleans up allure-results on success.
6. Email Notification: Sends an email notification with the build status and links to the reports.
7. Parameters: Allows users to select the test suite, browser, and mode for the test execution.

*/

//=====================================================================================================================================================================

/** Using command prompt for pipeline project **/

pipeline {

  agent {
    label 'Playwright_Agent'
  }
  
  tools {
    git 'Default'
  }

  options { 
      timestamps() 
      disableConcurrentBuilds()   // Prevents multiple builds from running simultaneously.
      skipDefaultCheckout()         // Prevents Jenkins from automatically checking out the repository.

        buildDiscarder(logRotator(    // Controls how many previous builds and archived reports Jenkins retains
            numToKeepStr: '20',
            artifactNumToKeepStr: '20'
        ))
  }
  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: ['smoke', 'regression', 'smoke-regression', 'E2E'],
      description: 'Select the test suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['Google Chrome', 'firefox', 'webkit'],
      description: 'Select the browser for tests'
    )
    choice(
      name: 'MODE',
      choices: ['headless', 'headed'],
      description: 'Run tests in headless or headed mode'
    )
  }
  environment {
    NODE_ENV = 'test'
    CI = '1'
  }
  stages {
      stage('Clean previous build reports'){
         steps{
    	   bat '''
        		if exist custom-report rmdir /S /q custom-report
        		if exist allure-results rmdir /S /q allure-results
        		
        		mkdir custom-report
                mkdir allure-results
              '''
	    }
    }
    stage('Install Dependencies') {
      steps {
         bat 'npm ci'
      }
    }
    stage('Install Playwright Browsers & Dependencies') {
      steps {
        bat 'npx playwright install --with-deps'
        /** Note - In local vscode will creates .env.example file as same as .env file by removing the values(such as passwords and all). and we will push only .env.example file to github, not .env file
          In github below command creates another .env file by copying data from .env.example **/
      //  bat 'if exist .env.example copy /Y .env.example .env'    
      }
    }
    
    stage('Run Playwright Tests') {
      steps {
        script {
          def suite = params.TEST_SUITE
          def browserFlag = "--project=\"${params.BROWSER}\""
          def modeFlag = params.MODE == 'headed' ? '--headed' : ''
          bat "npm run ${suite} -- ${browserFlag} ${modeFlag}"
        }
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**,custom-report/**,allure-results/**', allowEmptyArchive: true
      junit testResults: 'junit-TestReport.xml', allowEmptyResults: true
      allure includeProperties: false, results: [[path: 'allure-results']]
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'playwright-report/',
        reportFiles: 'index.html',
        reportName: 'PlaywrightHTMLReport'
      ])
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'custom-report',
        reportFiles: '*.html',
        reportName: 'CustomTestReport'
      ])
      /*emailext(
        subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
        body: """
            <h2>Playwright Test Execution Report</h2>
            <p><b>Job:</b> ${env.JOB_NAME}</p>
            <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
            <p><b>Status:</b> ${currentBuild.currentResult}</p>
            <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
            <p><b>Browser:</b> ${params.BROWSER}</p>
            <p>
              <a href="${env.BUILD_URL}">Open Jenkins Build</a> |
              <a href="${env.BUILD_URL}Playwright_20HTML_20Report">Open Playwright HTML Report</a> |
              <a href="${env.BUILD_URL}Custom_20Test_20Report">Open Custom Report</a>
            </p>
        """,
        to: "RECIVER_EMAIL_ADDRESS", //Replace with the recipient's email address
        from: "SENDER_EMAIL_ADDRESS", //Replace with the sender's email address
        replyTo: "RECIVER_EMAIL_ADDRESS",  //Replace with the recipient's email address
        mimeType: "text/html" //Defines the format of the email body. text/html allows HTML formatting (tables, colors, bold text, links, etc.).
      )*/
    }
    success {
        echo '==========================================='
        echo 'BUILD SUCCESSFUL!'
        echo '==========================================='
    }

    failure {
        echo '==========================================='
        echo 'BUILD FAILED!'
        echo '==========================================='
    }
  }
}


//=====================================================================================================================================================================






//=====================================================================================================================================================================

/** Using powershell for pipeline project **/

// pipeline {

//   agent {
//     label 'Playwright_Agent'
//   }

//   tools {
//     git 'Default'
//   }

//   options { timestamps() }
//   parameters {
//     choice(
//       name: 'TEST_SUITE',
//       choices: ['smoke', 'regression', 'smoke-regression', 'E2E'],
//       description: 'Select the test suite to run'
//     )
//     choice(
//       name: 'BROWSER',
//       choices: ['Google Chrome', 'firefox', 'webkit'],
//       description: 'Select the browser for tests'
//     )
//     choice(
//       name: 'MODE',
//       choices: ['headless', 'headed'],
//       description: 'Run tests in headless or headed mode'
//     )
//   }
//   environment {
//     NODE_ENV = 'test'
//     CI = '1'
//   }
//   stages {
//     stage('🔄 Checkout') {
//       steps {
//         checkout scm
//       }
//     }
//     stage('📦 Install Dependencies') {
//       steps {
//          powershell 'npm ci'
//       }
//     }
//     stage('🤖 Install Playwright Browsers & Dependencies') {
//       steps {
//         powershell 'npx playwright install --with-deps'
//         /* Note - In local vscode will creates .env.example file as same as .env file by removing the values(such as passwords and all). and we will push only .env.example file to github, not .env file
//           In github below command creates another .env file by copying data from .env.example */
//        // powershell 'Copy-Item .env.example .env -ErrorAction SilentlyContinue'
//       }
//     }
    
//     stage('▶️ Run Playwright Tests') {
//       steps {
//         script {
//           def suite = params.TEST_SUITE
//           def browserFlag = "--project=\"${params.BROWSER}\""
//           def modeFlag = params.MODE == 'headed' ? '--headed' : ''
//           powershell "npm run ${suite} -- ${browserFlag} ${modeFlag}"
//         }
//       }
//     }
//   }
//   post {
//     always {
//       archiveArtifacts artifacts: 'playwright-report/**,custom-report/**,allure-results/**', allowEmptyArchive: true
//       junit testResults: 'junit-TestReport.xml', allowEmptyResults: true
//       allure includeProperties: false, results: [[path: 'allure-results']]
//       publishHTML([
//         allowMissing: true,
//         alwaysLinkToLastBuild: true,
//         keepAll: true,
//         reportDir: 'playwright-report/',
//         reportFiles: 'index.html',
//         reportName: 'Playwright HTML Report'
//       ])
//       publishHTML([
//         allowMissing: true,
//         alwaysLinkToLastBuild: true,
//         keepAll: true,
//         reportDir: 'custom-report/',
//         reportFiles: '*.html',
//         reportName: 'Custom Test Report'
//       ])
//       emailext(
//         subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
//         body: """
//             <h2>Playwright Test Execution Report</h2>
//             <p><b>Job:</b> ${env.JOB_NAME}</p>
//             <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
//             <p><b>Status:</b> ${currentBuild.currentResult}</p>
//             <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
//             <p><b>Browser:</b> ${params.BROWSER}</p>
//             <p>
//               <a href="${env.BUILD_URL}">Open Jenkins Build</a> |
//               <a href="${env.BUILD_URL}Playwright_20HTML_20Report">Open Playwright HTML Report</a> |
//               <a href="${env.BUILD_URL}Custom_20Test_20Report">Open Custom Report</a>
//             </p>
//         """,
//         to: "RECIVER_EMAIL_ADDRESS", //Replace with the recipient's email address
//         from: "SENDER_EMAIL_ADDRESS", //Replace with the sender's email address
//         replyTo: "RECIVER_EMAIL_ADDRESS",  //Replace with the recipient's email address
//         mimeType: "text/html" //Defines the format of the email body. text/html allows HTML formatting (tables, colors, bold text, links, etc.).
//       )
//     }
//     success {
//       script {
//         powershell 'Remove-Item -Recurse -Force allure-results'
//       }
//     }
//   }
// }


//=====================================================================================================================================================================