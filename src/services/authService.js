import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../model/index.js';

export async function registerUser(firstName, lastName, email, password) {
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({
        first_name: firstName,
        last_name: lastName,
        email: email,
        password: hash
    });
    return user.id;
}

export async function loginUser(email, password) {
    const user = await User.findOne({ where: { email } });
    if (!user) throw new Error('Invalid credentials');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Invalid credentials');

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });

    await User.update({ refresh_token: refreshToken }, { where: { id: user.id } });

    return { token, refreshToken };
}