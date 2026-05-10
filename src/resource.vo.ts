import { ApiProperty } from "@nestjs/swagger";

export class ResourceVo {
  @ApiProperty({ name: 'id', example: 1 })
  id: number;

  @ApiProperty({ name: 'name', example: 'Example Resource' })
  name: string;

  @ApiProperty({ name: 'description', example: 'This is an example resource created for demonstration purposes.' })
  description: string;

  @ApiProperty({ name: 'tags', type: [String], example: ['example', 'demo', 'nestjs'] })
  tags: string[];
}