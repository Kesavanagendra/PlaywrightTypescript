
/* 
- Below config to run test without open the browser. By default headless : false,
- headless : true  (Note - we need to set in playwrightConfig.cofig.ts file -> users data)
- And below headless modes will work only from terminal commands. 
- cmd to execute: npx playwright test script_path
*/


/* 
- Enable the req browsers from playwrightConfig.cofig.ts file 
- run below cmd from terminal
- npx playwright test script_path --project='Google Chrome'
*/


/*
- while run the below cmd from terminal. It will open the two windows (Browser_window & Inspector_window).
- performing the actions on browser_window.. parallely code will be generate on Inspector_window
- npx playwright codegen
*/



/*
Watch mode in playwright
========================
- We can enable this watch mode at any level (Project, Spect ad test case).
- Once if enabled at any level. And any changes occurs in that enabled level. It will start the execution of that file automatically
- To enable this watch mode on any level..click on Testing icon on panels..And then click on eye icon of that file(project, spect and test case).
*/


/*
Playwright UI mode
==================
-- Cmd to use this mode (npm playwright test --ui)
-- It will open the new interface in playwright mode as same as VS code interface.
-- If we execute any thing from playwright UI mode.. ot will display the end to end executions in frames wise.
-- And it gives a live DOM screenshots of that executions like before and after perform each actions.
-- we can inspect the element from that screenshots also as it's a live DOM..
*/


/*
Trace viewer
============
-- In playwrigt.config.ts file.. need to enable as per requirement as shown below
trace : 'on'
-- This trace feature wil work only if run from terminal.. (npx playwright test spec_file_path)
-- After execution, it will fetch the trace details on report. from that we can access.
-- It will open the separate playwright window tab as same as the playwright ui mode..
-- we can perform all features which are available on playwright UI mode.
*/


/*
Reports
=======
- we can generate the different types of reports in playwright. we need to set the config details in playwright.config.ts file..
reporter: [
                ['html'],
                // ['list'],
                ['dot'],
                ['json' , {outputFile : 'JSON-TestReport.json'}],
                ['junit' , {outputFile : 'junit-TestReport.xml'}],
          ],

*/



/*
Record the video of execution
=============================
- We need to update the config with below details in playwright.config.ts of 'use' dataset
video : 'on'
- This feature wil work only if run from terminal.. (npx playwright test spec_file_path)
-  After execution, it will fetch the video on report. from that we can access.
*/


/*
Parallel execution
==================
- we need to update the config with below details in playwright.config.ts..
 fullyParallel: true,
 workers: process.env.CI ? 1 : 1,               (first digit indicates for CI/CD, and second digit for current/ local)
-This feature wil work only if run from terminal.. (npx playwright test spec_file_path)

*/


/*
To generate Allure Report
========================= 
- npm install -g --save-dev allure-commandline
- npm install --save-dev allure-playwright
- we need to update the config with below details in playwright.config.ts of reports dataset..
['allure-playwright']
- run the test from terminal (npx playwright test spec_file_path)
- npx allure serve allure-results  (or)  allure generate allure-results --clean
- allure open
*/



/*
Execute only last changed spec files from last GIT commit.
=========================================================
- make sure code integrated with Github..
- From terminal we need to execute the below command
- npx playwright test --only-changed
*/



/*
To maximizxe the browser
========================
- In playwrightconfig.ts file, under the use dataset, we need to add these below objects, to set the maximize view port of browser
launchOptions:{
      args: ['--start-maximized']
},

-----or else if not working

setViewPortSize
===============
- In playwrightconfig.ts file, under the project dataset, we need to add below parameter in req browser use object.
viewport : {width:1920, height:1080},

*/