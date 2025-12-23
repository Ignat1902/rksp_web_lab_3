import { Controller} from '@nestjs/common';
import { Body, Query, Param } from '@nestjs/common';
import { Get, Put, Post, Delete } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './DTO/user.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('users')
export class UserController {
    constructor(private readonly user_service: UserService) {}

    @ApiOperation({ summary: 'Получение списка всех пользователей'})
    @Get()
    get_all_users() {
        return this.user_service.find_all();
    }

    @ApiOperation({ summary: 'Поиск пользователя по username'})
    @Get(':username')
    get_user_by_username(@Param('username') username: string) {
        return this.user_service.find_by_username(username);
    }

    @ApiOperation({ summary: 'Создание пользователя'})
    @Post()
    create_user(@Body() user_dto: UserDto) {
        return this.user_service.create_user(user_dto);
    }

    @ApiOperation({ summary: 'Изменение username пользователя'})
    @Put('update_username_by_id')
    update_username(@Query('id') id: number, @Query('new_username') new_username: string) {
        return this.user_service.update_username(+id, new_username);
    }

    @ApiOperation({ summary: 'Изменение email пользователя'})
    @Put('update_email_by_id')
    update_email(@Query('id') id: number, @Query('new_email') new_email: string) {
        return this.user_service.update_email(+id, new_email);
    }

    @ApiOperation({ summary: 'Изменение пароля пользователя'})
    @Put('update_password_by_id')
    update_password(@Query('id') id: number, @Query('new_password') new_password: string) {
        return this.user_service.update_password(+id, new_password);
    }

    @ApiOperation({ summary: 'Удаление пользователя'})
    @Delete(':id')
    delete_user(@Param('id') id: number) {
        return this.user_service.delete_by_id(+id);
    }

    @ApiOperation({ summary: 'Получение информации о пользователе'})
    @Get('user_info/:username')
    get_user_info(@Param('username') username: string) {
        return this.user_service.get_user_info(username);
    }
}