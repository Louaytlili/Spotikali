import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
  ValidationPipe,
  HttpCode,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name);

  constructor(private authService: AuthService) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  async signup(@Body(ValidationPipe) signupDto: SignupDto) {
    this.logger.log(`🔐 Signup attempt for: ${signupDto.email}`);
    const result = await this.authService.signup(signupDto);
    
    return {
      success: true,
      message: 'User registered successfully',
      data: result,
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body(ValidationPipe) loginDto: LoginDto) {
    this.logger.log(`🔑 Login attempt for: ${loginDto.email}`);
    const result = await this.authService.login(loginDto);
    
    return {
      success: true,
      message: 'Login successful',
      data: result,
    };
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req) {
    this.logger.log(`👤 Profile request for user ID: ${req.user.id}`);
    const user = await this.authService.getProfile(req.user.id);
    
    return {
      success: true,
      message: 'Profile retrieved successfully',
      data: { user },
    };
  }

  @Post('validate')
  @HttpCode(HttpStatus.OK)
  async validateToken(@Body('token') token: string) {
    const user = await this.authService.validateToken(token);
    
    if (!user) {
      return {
        success: false,
        message: 'Invalid token',
        data: null,
      };
    }

    return {
      success: true,
      message: 'Token is valid',
      data: { user },
    };
  }

  @Get('test')
  @UseGuards(JwtAuthGuard)
  async testProtectedRoute(@Request() req) {
    return {
      success: true,
      message: 'Protected route accessed successfully',
      data: {
        user: req.user,
        timestamp: new Date().toISOString(),
      },
    };
  }
}