import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './user.schema';
import { RegisterUserDto } from 'common/dto/register-user.dto';


@Injectable()
export class UsersRepository {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(dto: RegisterUserDto) {
    const created = new this.userModel(dto);
    return created.save();
  }

  async findAll() {
    return this.userModel.find().lean();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email });
  }
}
