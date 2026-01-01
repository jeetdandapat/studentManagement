// import { Injectable, NotFoundException } from '@nestjs/common';
// import { CreateStudentDto } from './dto/studentCreate.Dto';

// @Injectable()
// export class StudentService {
//     private student:CreateStudentDto[]=[];

//     createStudent(CreateStudentDto:CreateStudentDto){

//         const newStudent=this.student.push(CreateStudentDto);

//         return newStudent;

//     }

//     getAllstudent(){
//         return this.createStudent;
//     }

//     getByID(email:string){
//         const student=this.student.find((student)=>student.email === email);
//         if(!student){
//             throw new NotFoundException('User not found');
//         }
//         return student;
//     }

// }























import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { CreateStudentDto } from './dto/studentCreate.Dto';
// import { resolve } from 'path';


export interface studentUser {
    name:string;
    email:string;
    age:number;
}

@Injectable()
export class StudentService {
  private student: studentUser[] = [];

  async create(createStudentDto: CreateStudentDto) {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const exist = this.student.find(
      (student) => student.email === createStudentDto.email,
    );

    if (exist) {
      throw new ConflictException('Email already exist');
    }

    const student: studentUser = {
      name: createStudentDto.name,
      email: createStudentDto.email,
      age: createStudentDto.age,
    };

    this.student.push(student);
    return student;
  }

  getAll() {
    return this.student;
  }

  async findByEmail(email: string) {
    const user = this.student.find(
      (student) => student.email === email,
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }
}
