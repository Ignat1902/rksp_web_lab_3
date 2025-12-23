import { Injectable } from "@nestjs/common";
import { User } from "./entities/user.entity";
import { UserDto } from "./DTO/user.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { GeneralUserDto } from "./DTO/general.user.dto";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly user_repository: Repository<User>
    ) {};

    async create_user(user_dto: UserDto): Promise<User> {
        const user = this.user_repository.create();
        user.username = user_dto.username;
        user.email = user_dto.email;
        user.password = user_dto.password;

        await this.user_repository.save(user);
        
        return user;
    }

    async find_all(): Promise<User[]> {
        const users = await this.user_repository.find();

        return users;
    }

    async find_by_username(username: string): Promise<UserDto> {
        const user = await this.user_repository.findOne({
            where: { username }
        }) as User;

        const user_dto = new UserDto();
        user_dto.username = user.username;
        user_dto.email = user.email;
        user_dto.password = user.password;

        return user_dto;
    }
    
    async update_username(id: number, new_username: string): Promise<User> {
        const user = await this.user_repository.findOne({
            where: { id }
        }) as User;

        user.username = new_username;
        await this.user_repository.save(user);

        return user;
    }

    async update_email(id: number, new_email: string): Promise<User> {
        const user = await this.user_repository.findOne({
            where: { id }
        }) as User;

        user.email = new_email;
        await this.user_repository.save(user);

        return user;
    }

    async update_password(id: number, new_password: string): Promise<User> {
        const user = await this.user_repository.findOne({
            where: { id }
        }) as User;

        user.password = new_password;
        await this.user_repository.save(user);

        return user;
    }

    async delete_by_id(id: number) {
        await this.user_repository.delete({ id });
    }

    async get_user_info(username: string): Promise<GeneralUserDto> {
        const user = await this.user_repository.findOne({
            where: { username }
        }) as User;

        const general_user_dto = new GeneralUserDto();
        general_user_dto.id = user.id;
        general_user_dto.username = user.username;
        general_user_dto.email = user.email;
        general_user_dto.createdAt = user.createdAt;

        return general_user_dto;
    }
}