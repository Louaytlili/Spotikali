import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { SupabaseService } from './supabase.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly supabaseService: SupabaseService
  ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('db-status')
  async getDbStatus() {
    return await this.supabaseService.testConnection();
  }

  @Get('supabase-info')
  async getSupabaseInfo() {
    const projectInfo = await this.supabaseService.getProjectInfo();

    return {
      message: 'Supabase project information',
      project: projectInfo,
      client_status: this.supabaseService.status
    };
  }

  @Get('debug/supabase')
  async getDebugInfo() {
    const [connectionTest, projectInfo] = await Promise.all([
      this.supabaseService.testConnection(),
      this.supabaseService.getProjectInfo()
    ]);

    return {
      timestamp: new Date().toISOString(),
      connection_test: connectionTest,
      project_info: projectInfo,
      client_status: this.supabaseService.status,
      environment_check: {
        supabase_url_set: !!process.env.SUPABASE_URL,
        supabase_key_set: !!process.env.SUPABASE_KEY,
        node_env: process.env.NODE_ENV || 'development'
      }
    };
  }
}