const db = require('./config/db');
const bcrypt = require('bcryptjs');
const createUsers = async () => {
    try {
        const adminPassword = await bcrypt.hash('Admin@123', 10);
        const supervisorPassword = await bcrypt.hash('Supervisor@123', 10);
        const sql = `
            INSERT INTO users (name, email, password, role)
            VALUES ?
        `;
        const users = [
            ['Admin', 'admin@gmail.com', adminPassword, 'admin'],
            ['Supervisor', 'supervisor@gmail.com', supervisorPassword, 'supervisor']
        ];
        db.query(sql, [users], (err, result) => {
            if (err) {
                console.log('Error creating users:', err.message);
            } else {
                console.log('Admin and Supervisor created successfully!');
            }
            db.end();
        });
    } catch (error) {
        console.log(error.message);
        db.end();
    }
};
createUsers();