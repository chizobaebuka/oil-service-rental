import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ToolsService } from './tools.service';
import { ToolsController } from './tools.controller';
import { Tool } from './tool.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Tool])],
    providers: [ToolsService],
    controllers: [ToolsController],
    exports: [ToolsService],
})
export class ToolsModule { }
