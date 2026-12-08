module.exports = {
    
    default: {
        "tags": "@Regression",
        require: [
            "src/test/step-definitions/**/*.ts",
            "src/test/hooks/**/*.ts" 
        ],
        paths:[
            "src/test/features/**/*.feature"
        ],
        requireModule: [
            "ts-node/register"
        ],
        format: [
            "progress-bar",
            [
                "json",
                "reports/cucumber-report.json"
            ],
            [
                "html",
                "reports/cucumber-reports.html"
            ]
        ]
    }
};
    
    
    // "default": {
    //     "tags": "@MapsAutomation",
    //     "formatOptions": {
    //         "snippetInterface": "async-await"
    //     },
    //     "paths": [
    //         "src/test/features/**/*.feature"
    //     ],
    //     "dryRun": false,
    //     "require": [
    //         "src/test/utils/**/*.ts",
    //         "src/test/steps/**/*.ts"
    //     ],
    //     "requireModule": [
    //         "ts-node/register"
    //     ],
