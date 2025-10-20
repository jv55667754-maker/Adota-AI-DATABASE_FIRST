module.exports = {
  dialect: "mysql",
  host: "127.0.0.1",
  port: 3306,
  database: "ai",
  username: "root",
  password: "123456",
  directory: "./models",
  additional: { timestamps: false, underscored: true },
  caseModel: "p",
  caseFile: "c",
  camel: true,
};