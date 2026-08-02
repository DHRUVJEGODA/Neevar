const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

class MemoryDb {
  constructor() {
    this.users = [];
    this.products = [];
    this.orders = [];
    this.coupons = [];

    // Seed default admin user
    this.seedDefaults();
  }

  async seedDefaults() {
    const adminPassword = await bcrypt.hash("AdminPassword123", 10);
    this.users.push({
      _id: "admin_01",
      name: "Admin Neevar",
      email: "admin@neevar.in",
      password: adminPassword,
      role: "admin",
      createdAt: new Date().toISOString(),
      getSignedJwtToken() {
        return jwt.sign(
          { id: this._id, role: this.role },
          process.env.JWT_SECRET || "neevar_jwt_secret",
          { expiresIn: "30d" }
        );
      },
      async matchPassword(entered) {
        return bcrypt.compare(entered, this.password);
      },
    });
  }

  async findUserByEmail(email) {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  async findUserById(id) {
    return this.users.find((u) => u._id === id);
  }

  async createUser({ name, email, password }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      _id: "usr_" + Math.random().toString(36).substr(2, 9),
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: "user",
      createdAt: new Date().toISOString(),
      getSignedJwtToken() {
        return jwt.sign(
          { id: this._id, role: this.role },
          process.env.JWT_SECRET || "neevar_jwt_secret",
          { expiresIn: "30d" }
        );
      },
      async matchPassword(entered) {
        return bcrypt.compare(entered, this.password);
      },
    };
    this.users.push(newUser);
    return newUser;
  }
}

module.exports = new MemoryDb();
