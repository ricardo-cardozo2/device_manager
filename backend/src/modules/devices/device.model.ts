import { DataTypes, Model, Optional } from 'sequelize';

import { sequelize } from '../../config/db';

type DeviceStatus = 'ACTIVE' | 'INACTIVE';

interface DeviceAttrs {
  id: number;
  name: string;
  mac: string;
  status: DeviceStatus;
  created_at: Date;
}

type DeviceCreation = Optional<DeviceAttrs, 'id' | 'status' | 'created_at'>;

export class Device extends Model<DeviceAttrs, DeviceCreation> implements DeviceAttrs {
  declare id: number;
  declare name: string;
  declare mac: string;
  declare status: DeviceStatus;
  declare created_at: Date;
}

Device.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    mac: { type: DataTypes.STRING(32), allowNull: false, unique: true },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE'),
      allowNull: false,
      defaultValue: 'ACTIVE',
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'devices',
    timestamps: false,
  },
);
