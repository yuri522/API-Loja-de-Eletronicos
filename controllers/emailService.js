const nodemailer = require("nodemailer");

// Configuração do transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // ou outro serviço que você usa
  auth: {
    user: "yuri.gsj1@gmail.com",
    pass: "wmoj omsf nyha ploz" // senha de app que você mencionou
  }
});

// Função para enviar e-mail
async function enviarEmailCadastro(destinatario, nome) {
  const mailOptions = {
    from: "seuemail@gmail.com",
    to: destinatario,
    subject: "Cadastro realizado com sucesso!",
    text: `Olá ${nome},\n\nSeu cadastro foi realizado com sucesso!`
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("E-mail enviado para:", destinatario);
  } catch (err) {
    console.error("Erro ao enviar e-mail:", err);
  }
}

module.exports = { enviarEmailCadastro };
