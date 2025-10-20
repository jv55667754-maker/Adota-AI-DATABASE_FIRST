var DataTypes = require("sequelize").DataTypes;
var _Address = require("./address");
var _Adoption = require("./adoption");
var _Company = require("./company");
var _Companyphonenumber = require("./companyphonenumber");
var _Dog = require("./dog");
var _Image = require("./image");
var _Phonenumber = require("./phonenumber");
var _Sequelizemeta = require("./sequelizemeta");
var _User = require("./user");
var _Userphonenumber = require("./userphonenumber");

function initModels(sequelize) {
  var Address = _Address(sequelize, DataTypes);
  var Adoption = _Adoption(sequelize, DataTypes);
  var Company = _Company(sequelize, DataTypes);
  var Companyphonenumber = _Companyphonenumber(sequelize, DataTypes);
  var Dog = _Dog(sequelize, DataTypes);
  var Image = _Image(sequelize, DataTypes);
  var Phonenumber = _Phonenumber(sequelize, DataTypes);
  var Sequelizemeta = _Sequelizemeta(sequelize, DataTypes);
  var User = _User(sequelize, DataTypes);
  var Userphonenumber = _Userphonenumber(sequelize, DataTypes);

  Company.belongsTo(Address, { as: "addressUu", foreignKey: "addressUuid"});
  Address.hasOne(Company, { as: "company", foreignKey: "addressUuid"});
  User.belongsTo(Address, { as: "addressUu", foreignKey: "addressUuid"});
  Address.hasMany(User, { as: "users", foreignKey: "addressUuid"});
  Companyphonenumber.belongsTo(Company, { as: "companyUu", foreignKey: "companyUuid"});
  Company.hasMany(Companyphonenumber, { as: "companyphonenumbers", foreignKey: "companyUuid"});
  Dog.belongsTo(Company, { as: "companyUu", foreignKey: "companyUuid"});
  Company.hasMany(Dog, { as: "dogs", foreignKey: "companyUuid"});
  Adoption.belongsTo(Dog, { as: "dogUu", foreignKey: "dogUuid"});
  Dog.hasMany(Adoption, { as: "adoptions", foreignKey: "dogUuid"});
  Image.belongsTo(Dog, { as: "dogUu", foreignKey: "dogUuid"});
  Dog.hasMany(Image, { as: "images", foreignKey: "dogUuid"});
  Companyphonenumber.belongsTo(Phonenumber, { as: "phoneNumberUu", foreignKey: "phoneNumberUuid"});
  Phonenumber.hasMany(Companyphonenumber, { as: "companyphonenumbers", foreignKey: "phoneNumberUuid"});
  Userphonenumber.belongsTo(Phonenumber, { as: "phoneNumberUu", foreignKey: "phoneNumberUuid"});
  Phonenumber.hasMany(Userphonenumber, { as: "userphonenumbers", foreignKey: "phoneNumberUuid"});
  Adoption.belongsTo(User, { as: "userUu", foreignKey: "userUuid"});
  User.hasMany(Adoption, { as: "adoptions", foreignKey: "userUuid"});
  Userphonenumber.belongsTo(User, { as: "userUu", foreignKey: "userUuid"});
  User.hasMany(Userphonenumber, { as: "userphonenumbers", foreignKey: "userUuid"});

  return {
    Address,
    Adoption,
    Company,
    Companyphonenumber,
    Dog,
    Image,
    Phonenumber,
    Sequelizemeta,
    User,
    Userphonenumber,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
