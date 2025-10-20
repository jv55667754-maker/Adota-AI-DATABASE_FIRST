const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Company', {
    uuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    cnpj: {
      type: DataTypes.STRING(14),
      allowNull: false,
      unique: "cnpj"
    },
    email: {
      type: DataTypes.STRING(254),
      allowNull: false
    },
    password: {
      type: DataTypes.STRING(60),
      allowNull: false
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP')
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    addressUuid: {
      type: DataTypes.CHAR(36),
      allowNull: true,
      references: {
        model: 'address',
        key: 'uuid'
      },
      unique: "company_addressUuid_foreign_idx"
    }
  }, {
    sequelize,
    tableName: 'company',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "uuid" },
        ]
      },
      {
        name: "cnpj",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "cnpj" },
        ]
      },
      {
        name: "addressUuid",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "addressUuid" },
        ]
      },
    ]
  });
};
