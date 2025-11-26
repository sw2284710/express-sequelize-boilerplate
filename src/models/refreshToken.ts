import { DataTypes, Model, Sequelize, Optional } from 'sequelize';

interface RTAttributes {
  id: string;
  token: string;
  userId: string;
  revoked: boolean;
  expiresAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface RTCreationAttributes extends Optional<RTAttributes, 'id' | 'revoked'> {}

export class RefreshToken extends Model<RTAttributes, RTCreationAttributes> implements RTAttributes {
  public id!: string;
  public token!: string;
  public userId!: string;
  public revoked!: boolean;
  public expiresAt!: Date;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

export default (sequelize: Sequelize) => {
  RefreshToken.init(
    {
      id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
      token: { type: DataTypes.STRING, allowNull: false },
      userId: { type: DataTypes.UUID, allowNull: false },
      revoked: { type: DataTypes.BOOLEAN, defaultValue: false },
      expiresAt: { type: DataTypes.DATE, allowNull: false },
    },
    {
      sequelize,
      modelName: 'RefreshToken',
      tableName: 'refresh_tokens',
      underscored: true,
      timestamps: true,
    }
  );

  return RefreshToken;
};
