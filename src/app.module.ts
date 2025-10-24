import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ProductsModule } from './products/products.module';



@Module({
  imports: [ConfigModule.forRoot({
    envFilePath: ".env",
    isGlobal: true
  }),

  GraphQLModule.forRoot<ApolloDriverConfig>({
    driver: ApolloDriver,
    autoSchemaFile: "schema.graphql",
    sortSchema: true,
    playground: true,
  }),


  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (config: ConfigService) => ({
      type: config.get<"postgres">("DB_CONNECTION"),
      host: config.get<string>("DB_HOST"),
      username: config.get<string>("DB_USERNAME"),
      password: config.get<string>("DB_PASSWORD"),
      port: config.get<number>("DB_PORT"),
      database: config.get<string>("DB_DATABASE"),
      synchronize: true,
      autoLoadEntities: true,
      logging: true,
      entities: [__dirname + "dist/**/*.entity{.ts,.js}"],
    })
  }),
    UsersModule,
    ProductsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }