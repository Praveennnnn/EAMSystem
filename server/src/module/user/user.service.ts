import { Injectable } from '@nestjs/common';
import { DbProvider } from 'src/Database/db';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class UserService {

    constructor(
        private readonly db: DbProvider,
        private readonly authService: AuthService,

    ) { }

    async createUser(payLoad: any) {
        try {
         const filteredPayLoad = await this.authService.handlePassword(payLoad)
            const query = await this.db
                .getDb()
                .table("Users")
                .insert(filteredPayLoad)
                .returning('id')
            return await query
        } catch (error) {
            console.log(error);

        }
    }
}
