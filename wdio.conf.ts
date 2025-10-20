export const config: WebdriverIO.Config = {
    
    runner: 'local',
    tsConfigPath: './tsconfig.json',
    
   
    specs: [
        './features/**/*.feature'
    ],
    // Patterns to exclude.
    exclude: [
        // 'path/to/excluded/files'
    ],
    
    maxInstances: 1,
   
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': { 
            args: ['--headless', '--no-sandbox', '--disable-gpu', '--window-size=1280,800'] 
        }
    },
    // {
    //     // Firefox
    //     browserName: 'firefox',
    //     'moz:firefoxOptions': {
    //         args: ['-headless'],
    //     },
    // }
    ],

    
    // Level of logging verbosity: trace | debug | info | warn | error | silent
    logLevel: 'error',
    
    bail: 0,
    
    waitforTimeout: 10000,
    
    connectionRetryTimeout: 120000,
    
    connectionRetryCount: 3,
    
    framework: 'cucumber',
    
    reporters: ['spec',['allure', {outputDir: 'allure-results'}]],

    // If you are using Cucumber you need to specify the location of your step definitions.
    cucumberOpts: {
        // <string[]> (file/dir) require files before executing features
        require: ['./features/step-definitions/**/*.ts'],
        // <boolean> show full backtrace for errors
        backtrace: false,
        // <string[]> ("extension:module") require files with the given EXTENSION after requiring MODULE (repeatable)
        requireModule: [],
        // <boolean> invoke formatters without executing steps
        dryRun: false,
        // <boolean> abort the run on first failure
        failFast: false,
        // <string[]> Only execute the scenarios with name matching the expression (repeatable).
        name: [],
        // <boolean> hide step definition snippets for pending steps
        snippets: true,
        // <boolean> hide source uris
        source: true,
        // <boolean> fail if there are any undefined or pending steps
        strict: false,
        // <string> (expression) only execute the features or scenarios with tags matching the expression
        tagExpression: '',
        // <number> timeout for step definitions
        timeout: 60000,
        // <boolean> Enable this config to treat undefined definitions as warnings.
        ignoreUndefinedDefinitions: false
    },


}
