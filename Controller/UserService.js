const mongoose = require('mongoose');
const userModel = require('../Model/UserModel');


// Create a new user
const createUser = async (req, res) => {
    try{
        const { username, email, password, phone, gender } = req.body;

        const excistingUser = await userModel.findOne({ email });
        if(excitingUser){
            return res.status(400).json({ message: 'User already exists' });
        }

        const phoneExists = await userModel.findOne({ phone });
        if(phoneExists){
            return res.status(400).json({ message: 'Phone number already exists' });
        }
        
        //hash password
        const hashedPassword = await bcrypt.hash(password, 3);

        // Create user
        const user = new UserModel({username, email, password: hashedPassword, phone, gender});
        await user.save();

        return res.status(201).json({ message: 'User created successfully', user });

    } catch (error) {
        return res.status(500).json({ message: 'Error creating user: ' + error.message });
    }
};

// Login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        return res.status(200).json({ message: 'Login successful', user });
    } catch (error) {
        return res.status(500).json({ message: 'Error logging in: ' + error.message });
    }
};

module.exports = {
    createUser,
    loginUser,
};