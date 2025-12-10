const jwt = require('jsonwebtoken')

const User = require('../models/User')

// get user by jwt token

const getUserByToken = async (token) => {

    if (!token) {
        res.status(422).json({ message: 'Acesso Negado!', })
    }

    const decoded = jwt.verify(token, 'nossosecret')

    const UserId = decoded.id

    const user = await User.findOne({ _id: UserId })

    return user
}
module.exports = getUserByToken