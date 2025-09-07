import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {

    public getHello(): string{
        return 'WOW-WOW'
    }

    public introducte(): string{
        return "My name is BOBIK "
    }

    public modifyDetail(): string{
        return "Successfully modified "
    }

}
