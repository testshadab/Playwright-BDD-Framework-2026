// config/environment.js
const prod = {
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    ENV: "prod"
};

const preprod = {
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    ENV: "preprod"
};

const staging = {
    baseUrl: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    ENV: "staging"
};
const ENV = process.env.TEST_ENV || "staging";
const environmentConfig = {
    prod,
    staging,
    preprod
};
export default environmentConfig[ENV];