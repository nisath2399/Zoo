import { Body, Controller, Get, Param, Post, Query} from '@nestjs/common';
import { CatService } from './cat.service';



// localhost:3000/cat
@Controller('cat')
export class CatController {
    constructor(private readonly catService: CatService) {}
    
    @Get()
    public getHello(): string {
        return this.catService.getHello();
    }

    @Get('greet/:id')
    public introduce(@Param('id') id: string, @Query() query: any): string {
        console.log('id: ', id);
        console.log('query: ', query);
        return this.catService.introduce();
    }

    @Post('edit')
    public modifyDetail(@Body() body: any): string {
        console.log('body: ', body);
        return this.catService.modifyDetail();
    }
}
