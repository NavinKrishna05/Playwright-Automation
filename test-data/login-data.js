
const loginData = [
    {
        username: 'standard_user',
        password: 'secret_sauce',
        expected: 'success'
    },
    {
        username: 'standard_user',
        password: 'wrong_password',
        expected: 'failure'
    },
    {
        username: 'locked_out_user',
        password: 'secret_sauce',
        expected: 'failure'
    }
];

module.exports = { loginData };
