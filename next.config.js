
const {PHASE_DEVELOPMENT_SERVER} = require('next/constants');

module.exports = (phase) => {
   
    if(phase === PHASE_DEVELOPMENT_SERVER){
        return {
        env: {
        mongodb_username: 'dhruv',
        mongodb_password: 'eh0sM1ztgB7Cqd2m',
        mongodb_clustername: 'cluster0',
        mongodb_database: 'my-site-dev',
    },
        }
    }
   
    return {
    env: {
        mongodb_username: 'dhruv',
        mongodb_password: 'eh0sM1ztgB7Cqd2m',
        mongodb_clustername: 'cluster0',
        mongodb_database: 'my-site',
    },
};
}   