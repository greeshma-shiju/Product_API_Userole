const {Pool}=require('pg');

const pool = new Pool({
    user:'productdb_user',
    password:'productapi',
    host:'localhost',
    port:3000,
    database:'productdb'
})
module.exports = pool;