import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '../modules/user/entity/user.entity';
import { Nonogram } from '../modules/nonogram/entity/nonogram.entity';
import { Game } from '../modules/game/entity/game.entity';
import { ConfigModule } from '@nestjs/config';
import { AuthModule, GameModule, NonogramModule, UserModule } from '../modules';
import { Cipher, EncryptionModule } from '@hedger/nestjs-encryption';

// Set on Vercel by the Neon integration; local/Docker setups keep using DB_*.
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      // Pass pg explicitly so bundlers/serverless tracing include it.
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      dialectModule: require('pg'),
      ...(databaseUrl
        ? { uri: databaseUrl, dialectOptions: { ssl: true } }
        : {
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT, 10) || 5432,
            username: process.env.DB_USERNAME || 'postgres',
            password: process.env.DB_PASSWORD || 'postgres',
            database: process.env.DB_NAME || 'nonogramdb',
          }),
      models: [User, Nonogram, Game],
      autoLoadModels: true,
      synchronize: true,
      logging: true,
    }),
    EncryptionModule.forRoot({
      key: process.env.KEY,
      cipher: Cipher.AES_256_CBC,
    }),
    UserModule,
    NonogramModule,
    GameModule,
    AuthModule,
    ConfigModule.forRoot(),
  ],
})
export class AppModule {}
