import { Injectable } from '@nestjs/common';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository,
  ) {}

  findByEmail(email: string) {
    return this.userRepository.findByEmail(email);
  }

  findById(id: string) {
    return this.userRepository.findById(id);
  }

  create(data: {
    name: string;
    email: string;
    passwordHash: string;
  }) {
    return this.userRepository.create(data);
  }

  updateRefreshToken(
    userId: string,
    hash: string | null,
  ) {
    return this.userRepository.updateRefreshToken(
      userId,
      hash,
    );
  }
}