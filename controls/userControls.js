const dbPool = require('../config/db');
const bcrypt = require('bcryptjs');

const createUser = async (req, res) => {

    try {
        const { userName, role } = req.body;

        if (!userName || !role) {
            return res.status(400).json({ message: "User Name and Role are required.." });
        }

        const query = 'INSERT INTO users (username, role) VALUES ($1, $2) RETURNING *';
        const result = await dbPool.query(query, [userName, role]);

        return res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }

}

const getUser = async (req, res) => {

    try {
        const { id } = req.params;

        const query = 'SELECT * FROM users WHERE id = $1';
        const user = await dbPool.query(query, [id]);

        if (!user.rows.length) {
            return res.status(404).json({ message: 'User Not Found' });
        }

        return res.status(200).json({ data: user.rows[0] });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server Error' });
    }

}

const getAllUsers = async (req, res) => {

    try {
        const query = 'SELECT * FROM users ORDER BY id ASC';
        const allUsers = await dbPool.query(query);
        return res.status(200).json({ data: allUsers.rows });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

const updateUser = async (req, res) => {

    try {
        const { id } = req.params;
        const { userName, role } = req.body;

        if (!userName || !role) {
            return res.status(400).json({ message: "Both userName and Role are required" });
        }

        const query = 'UPDATE users SET username = $1, role = $2 WHERE id = $3 RETURNING *';
        const results = await dbPool.query(query, [userName, role, id]);


        if (!results.rows.length) {
            return res.status(404).json({ message: "User Not Found With Given Id" });
        }

        return res.status(200).json({ message: 'Updated Successfully', "results": results.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
}

const deleteUser = async (req, res) => {

    try {

        const { id } = req.params;

        const query = 'delete from users where id = $1 returning *';
        const results = await dbPool.query(query, [id]);

        if (!results.rows.length) {
            return res.status(404).json({ message: 'User Not Found' });
        }

        return res.status(200).json({ message: 'User Deleted Successfully', data: results.rows[0] });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: 'Server Error' });
    }
}

const registerUser = async (req, res) => {

    try {
        const { username, role, email, password } = req.body;

        if (!username || !role || !email || !password) {
            return res.status(400).json({ message: 'username, role, email and password are required...' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'insert into users(username, role, email, password) values($1, $2, $3, $4) RETURNING id, username, email, role, created_at;'
        const result = await dbPool.query(query, [username, role, email, hashedPassword]);

        return res.status(201).json({ message: 'User Registered Successfully', user: result.rows[0] });
    } catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ message: 'Email already Existed' });
        } else {
            console.error(err);
            return res.status(500).json({ message: 'Internal Server Error' });
        }
    }
}

module.exports = { createUser, getUser, getAllUsers, updateUser, deleteUser, registerUser };