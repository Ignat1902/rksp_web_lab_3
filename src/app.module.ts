import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { UserModule } from './user/user.module';
import { OrdersModule } from './orders/orders.module';
import { ReviewsModule } from './reviews/reviews.module';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [
    ProductsModule,
    UserModule,
    OrdersModule,
    ReviewsModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      port: 5432,
      database: 'web_lab_3',
      username: 'test_user',
      password: '12345',
      host: 'localhost',
      synchronize: false,
      logging: 'all',
      entities: ['dist/**/*.entity{.ts,.js}']
    })
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
