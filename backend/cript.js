require("dotenv").config();
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

// Conexão com o banco de dados
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '300406',
    database: 'db'
});


// Dados de teste
const users = [
  { email: "admin@email.com", password: "admin123" },
  { email: "user1@email.com", password: "senha123" },
  { email: "user2@email.com", password: "password456" },
];

// Função para inserir usuários
async function seedDatabase() {
  try {
    const db = await pool.getConnection();
    
    for (const user of users) {
      // Criptografar a senha antes de inserir
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await db.query("INSERT INTO users (email, password) VALUES (?, ?)", [user.email, hashedPassword]);
      console.log(`Usuário ${user.email} inserido com sucesso!`);
    }

    db.release();
    console.log("Seed concluído com sucesso!");
    process.exit();
  } catch (error) {
    console.error("Erro ao inserir dados:", error);
    process.exit(1);
  }
}

// Executar a função
seedDatabase();
