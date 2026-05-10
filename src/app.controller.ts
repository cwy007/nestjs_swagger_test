import { Body, Controller, Get, HttpStatus, Param, Post, Query, UnauthorizedException } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiBasicAuth, ApiBearerAuth, ApiBody, ApiCookieAuth, ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateResourceDto } from './create-resource.dto';
import { ResourceVo } from './resource.vo';

@ApiTags('AppController')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @ApiTags('Hello')
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @ApiBearerAuth('bearer')
  @ApiOperation({
    summary: 'Get query parameters a and b',
    description:
      'This endpoint accepts query parameters a and b and returns them in the response.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Query parameters received successfully.',
    type: String,
  })
  @ApiQuery({
    name: 'a',
    required: false,
    description: 'The first query parameter',
    type: String,
    example: 'exampleValueA',
  })
  @ApiQuery({
    name: 'b',
    required: true,
    description: 'The second query parameter',
    type: String,
    example: 'exampleValueB',
  })
  @Get('/resources')
  getQuery(@Query('a') a: string, @Query('b') b: string): string {
    console.log(`Received query parameters: a=${a}, b=${b}`);
    return `Query parameters received: a=${a}, b=${b}`;
  }

  @ApiCookieAuth('cookie')
  @ApiOperation({
    summary: 'Get a resource by ID',
    description:
      'This endpoint accepts a resource ID as a path parameter and returns the corresponding resource.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Resource retrieved successfully.',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access to the resource.',
  })
  @ApiParam({
    name: 'id',
    description: 'The ID of the resource to retrieve',
    example: 12345,
    required: true,
    type: Number,
  })
  @Get('/resources/:id')
  getResource(@Param('id') id: number): string {
    console.log(`Received resource ID: ${id}`);
    if (id !== 12345) {
      throw new UnauthorizedException('You are not authorized to access this resource.');
    }
    return `Resource ID: ${id}`;
  }

  @ApiBasicAuth('basic')
  @ApiOperation({
    summary: 'Create a new resource',
    description:
      'This endpoint accepts a name, description, and tags in the request body and creates a new resource with those details.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Resource created successfully.',
    type: ResourceVo,
    schema: {
      example: {
        id: 12345,
        name: 'Example Resource',
        description: 'This is an example resource created for demonstration purposes.',
        tags: ['example', 'demo', 'nestjs'],
      },
    },
  })
  @ApiBody({
    description: 'The details of the resource to create',
    type: CreateResourceDto,
    examples: {
      example1: {
        summary: 'Example resource creation',
        value: {
          name: 'Example Resource',
          description: 'This is an example resource created for demonstration purposes.',
          tags: ['example', 'demo', 'nestjs'],
        },
      },
      example2: {
        summary: 'Another example resource creation',
        value: {
          name: 'Another Example Resource',
          description: 'This is another example resource created for demonstration purposes.',
          tags: ['example', 'demo', 'nestjs'],
        },
      },
    },
  })
  @Post('/resources')
  createResource(@Body() createResourceDto: CreateResourceDto): ResourceVo {
    console.log('Creating a new resource', createResourceDto);

    const vo = new ResourceVo();
    vo.id = Math.floor(Math.random() * 10000);
    vo.name = createResourceDto.name;
    vo.description = createResourceDto.description;
    vo.tags = createResourceDto.tags;

    return vo;
  }
}
