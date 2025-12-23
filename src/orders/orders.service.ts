import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/orders.entity';
import { CreateOrderDto } from './DTO/create-order.dto';
import { User } from 'src/users/entities/users.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(createOrderDto: CreateOrderDto): Promise<Order> {
    const user = await this.userRepository.findOneBy({ id: createOrderDto.userId });
    const order = this.orderRepository.create({
      ...createOrderDto,
      user,
    });
    return await this.orderRepository.save(order);
  }

  async findAll(): Promise<Order[]> {
    return await this.orderRepository.find({ relations: ['user'] });
  }

  async findOne(id: number): Promise<Order> {
    return await this.orderRepository.findOne({ where: { id }, relations: ['user'] });
  }

  async update(id: number, updateOrderDto: Partial<CreateOrderDto>): Promise<Order> {
    if (updateOrderDto.userId) {
      const user = await this.userRepository.findOneBy({ id: updateOrderDto.userId });
      updateOrderDto = { ...updateOrderDto, user };
    }
    await this.orderRepository.update(id, updateOrderDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.orderRepository.delete(id);
  }
}