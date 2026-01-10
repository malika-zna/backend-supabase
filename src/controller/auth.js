const model = require('../model/auth');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      message: "Email dan password wajib diisi",
    })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      message: "Format email tidak valid"
    });
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[^a-zA-Z0-9\s]/.test(password);

  if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
    return res.status(400).json({
      message: "Password harus mengandung huruf besar, kecil, angka, dan simbol"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await model.createNewUser({ email, password: hashedPassword });
    res.json({
      message: "CREATE NEW USER SUKSES",
      data: { email, password }
    })
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ message: "Email sudah terdaftar" });
    }
    res.status(500).json({
      message: "Server Error",
      serverMessage: error.message
    })
  }
}

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await model.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Email tidak terdaftar" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Email atau Password salah" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: "LOGIN SUKSES",
      user: user,
      token: token
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", serverMessage: error.message });
  }
}

module.exports = {
  register,
  login,
}