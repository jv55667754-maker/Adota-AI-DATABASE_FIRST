const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('Adoption', {
    uuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      primaryKey: true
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
    userUuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      references: {
        model: 'user',
        key: 'uuid'
      }
    },
    dogUuid: {
      type: DataTypes.CHAR(36),
      allowNull: false,
      references: {
        model: 'dog',
        key: 'uuid'
      }
    },
    status: {
      type: DataTypes.ENUM('active','returned'),
      allowNull: false,
      defaultValue: "active"
    }
  }, {
    sequelize,
    tableName: 'adoption',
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
        name: "adoption_userUuid_foreign_idx",
        using: "BTREE",
        fields: [
          { name: "userUuid" },
        ]
      },
      {
        name: "adoption_dogUuid_foreign_idx",
        using: "BTREE",
        fields: [
          { name: "dogUuid" },
        ]
      },
    ]
  });
};
