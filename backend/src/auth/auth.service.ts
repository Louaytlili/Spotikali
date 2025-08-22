import { Injectable, ConflictException, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SupabaseService } from '../supabase.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { User, UserResponse } from './entities/user.entity';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private supabaseService: SupabaseService,
    private jwtService: JwtService,
  ) {}

  async signup(signupDto: SignupDto): Promise<{ user: UserResponse; access_token: string }> {
    const { firstname, lastname, email, password } = signupDto;

    try {
      // Check if user already exists
      const { data: existingUser } = await this.supabaseService.client
        .from('users')
        .select('id, email')
        .eq('email', email)
        .single();

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      // Create new user (no bcrypt - storing plain password as requested)
      const { data: newUser, error } = await this.supabaseService.client
        .from('users')
        .insert([
          {
            firstname,
            lastname,
            email,
            password, // Plain password as requested
            currentplan: null,
          },
        ])
        .select('id, firstname, lastname, email, currentplan, created_at')
        .single();

      if (error) {
        this.logger.error('Failed to create user:', error);
        throw new ConflictException('Failed to create user');
      }

      // Generate JWT token
      const payload = { email: newUser.email, sub: newUser.id };
      const access_token = this.jwtService.sign(payload);

      this.logger.log(`✅ New user registered: ${email}`);

      return {
        user: newUser,
        access_token,
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      this.logger.error('Signup error:', error);
      throw new ConflictException('Failed to create user');
    }
  }

  async login(loginDto: LoginDto): Promise<{ user: UserResponse; access_token: string }> {
    const { email, password } = loginDto;

    try {
      // Find user by email
      const { data: user, error } = await this.supabaseService.client
        .from('users')
        .select('id, firstname, lastname, email, password, currentplan, created_at')
        .eq('email', email)
        .single();

      if (error || !user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      // Validate password (plain text comparison as requested)
      if (user.password !== password) {
        throw new UnauthorizedException('Invalid credentials');
      }

      // Generate JWT token
      const payload = { email: user.email, sub: user.id };
      const access_token = this.jwtService.sign(payload);

      // Remove password from response
      const { password: _, ...userResponse } = user;

      this.logger.log(`✅ User logged in: ${email}`);

      return {
        user: userResponse,
        access_token,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      this.logger.error('Login error:', error);
      throw new UnauthorizedException('Invalid credentials');
    }
  }

  async findUserById(id: number): Promise<UserResponse | null> {
    try {
      const { data: user, error } = await this.supabaseService.client
        .from('users')
        .select('id, firstname, lastname, email, currentplan, created_at')
        .eq('id', id)
        .single();

      if (error || !user) {
        return null;
      }

      return user;
    } catch (error) {
      this.logger.error('Find user by ID error:', error);
      return null;
    }
  }

  async getProfile(userId: number): Promise<UserResponse> {
    const user = await this.findUserById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    return user;
  }

  async validateToken(token: string): Promise<UserResponse | null> {
    try {
      const payload = this.jwtService.verify(token);
      return await this.findUserById(payload.sub);
    } catch (error) {
      return null;
    }
  }
}