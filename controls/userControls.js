const dbPool = require('../config/db');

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
        res.status(500).json({ message: 'Internal Server Error' });
    }

}

const getUser = async (req, res) => {
    const { id } = req.params;

    console.log(id);

    const query = 'SELECT * FROM users WHERE id = $1';
    const user = await dbPool.query(query, [id]);

    console.log(user, 5599);

    if (!user.rows.length) {
        return res.status(404).json({ message: 'User Not Found' });
    }

    return res.status(200).json({ data: user.rows });
}

const getAllUsers = async (req, res) => {
    const query = 'SELECT * FROM users ORDER BY id ASC';
    const allUsers = await dbPool.query(query);
    return res.status(200).json({ data: allUsers.rows });
}

const updateUser = async (req, res)=>{
    const {id, userName, role} = req.body;

    if(!userName || !role){
        return res.status(400).json({message : "Both userName and Role are rquierd"});
    }

    const query = 'UPDATE users SET username = $1, role = $2 WHERE id = $3 RETURNING *';
    const results = await dbPool.query(query, [userName, role, id]);

    console.log(results.rows.length, 5599);

    if(!results.rows.length){
        return res.status(404).json({message : "User Not Found With Given Id"});
    }

    return res.status(200).json({message: 'Updated Successfully', "results" : results.rows});
}

const deleteUser = async (req, res)=>{
    const {id} = req.params;

    const query = 'delete from users where id = $1 returning *';
    const results = await dbPool.query(query, [id]);

    console.log(results, 5599);

    if(!results.rows.length){
      return  res.status(404).json({message: 'User Not Found'});
    }

   return res.status(200).json({message: 'User Deleted Successfully', data: results.rows});
}

module.exports = { createUser, getUser, getAllUsers, updateUser, deleteUser };