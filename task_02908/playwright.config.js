export default {
 testMatch:'**/*.spec.mjs',timeout:60000,outputDir:'test-results',
 webServer:{command:'python3 -m http.server 8921 --bind 127.0.0.1 --directory 03_reference',url:'http://127.0.0.1:8921',reuseExistingServer:false},
 use:{baseURL:'http://127.0.0.1:8921',viewport:{width:1360,height:850},launchOptions:{executablePath:process.env.CHROMIUM_PATH||undefined}}
}
