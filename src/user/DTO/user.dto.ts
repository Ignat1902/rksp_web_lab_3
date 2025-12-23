import { ApiProperty } from "@nestjs/swagger";

export class UserDto {
    @ApiProperty({example: 'john_doe', description: 'Имя пользователя'})
    username: string;
    
    @ApiProperty({example: 'john@example.com', description: 'Email пользователя'})
    email: string;

    @ApiProperty({example: 'password123', description: 'Пароль пользователя'})
    password: string;
}