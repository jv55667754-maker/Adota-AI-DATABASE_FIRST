// scripts/gen-models.cjs
const SequelizeAuto = require('sequelize-auto');

const db  = process.env.MYSQL_DATABASE || 'ai';
const usr = process.env.MYSQL_USER     || 'root';
const pwd = process.env.PASSWORD       || '123456';

const auto = new SequelizeAuto(db, usr, pwd, {
  host: '127.0.0.1',
  port: 3306,
  dialect: 'mysql',
  directory: './models',         // para onde gerar
  caseModel: 'p',                // PascalCase nos models
  caseFile: 'c',                 // camelCase nos arquivos
  camel: true,                   // campos em camelCase
  additional: {
    timestamps: false,           // sem createdAt/updatedAt
    underscored: true            // se quiser snake_case no DB
  }
});

auto.run().then(() => {
  console.log('✔ Models gerados em ./models');
}).catch(err => {
  console.error('✖ Erro ao gerar models:', err);
  process.exit(1);
});