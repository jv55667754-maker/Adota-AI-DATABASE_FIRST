const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Companyphonenumber', {
    uuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      primaryKey: true
    },
    companyUuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      references: {
        model: 'company',
        key: 'uuid'
      }
    },
    phoneNumberUuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      references: {
        model: 'phonenumber',
        key: 'uuid'
      }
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
    }
  }, {
    sequelize,
    tableName: 'companyphonenumber',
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
        name: "companyUuid",
        using: "BTREE",
        fields: [
          { name: "companyUuid" },
        ]
      },
      {
        name: "phoneNumberUuid",
        using: "BTREE",
        fields: [
          { name: "phoneNumberUuid" },
        ]
      },
    ]
  });
};
