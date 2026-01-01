import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/studentCreate.Dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  async create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentService.create(createStudentDto);
  }

  @Get()
  async getAll() {
    return this.studentService.getAll();
  }

  @Get(':email')
  async getByEmail(@Param('email') email: string) {
    return this.studentService.findByEmail(email);
  }
}

