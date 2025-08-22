import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService implements OnModuleInit {
    private readonly logger = new Logger(SupabaseService.name);
    private supabase: SupabaseClient;
    private connectionStatus: 'connecting' | 'connected' | 'failed' | 'unknown' = 'unknown';

    constructor(private configService: ConfigService) {
        this.initializeSupabase();
    }

    async onModuleInit() {
        await this.testAndLogConnection();
    }

    private initializeSupabase() {
        const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
        const supabaseKey = this.configService.get<string>('SUPABASE_KEY');

        if (!supabaseUrl || !supabaseKey) {
            this.logger.error('❌ Supabase credentials missing in .env file');
            throw new Error('Supabase URL and Key must be provided');
        }

        try {
            this.supabase = createClient(supabaseUrl, supabaseKey);
            this.connectionStatus = 'connecting';
        } catch (error) {
            this.logger.error('❌ Failed to initialize Supabase client:', error.message);
            this.connectionStatus = 'failed';
            throw error;
        }
    }

    private async testAndLogConnection() {
        const result = await this.testConnection();

        if (result.connected) {
            this.logger.log('✅ Supabase connected successfully');
            this.connectionStatus = 'connected';
        } else {
            this.logger.error('❌ Supabase connection failed:', result.message);
            this.connectionStatus = 'failed';
        }
    }

    get client(): SupabaseClient {
        return this.supabase;
    }

    get status(): string {
        return this.connectionStatus;
    }

    // Simplified connection test using Supabase client
    async testConnection(): Promise<{
        connected: boolean;
        message: string;
        details?: any;
        timestamp: string;
    }> {
        const timestamp = new Date().toISOString();

        try {
            // Test connection using auth session (doesn't require any tables)
            const { data, error } = await this.supabase.auth.getSession();

            if (error && error.message.includes('fetch')) {
                // Network error
                return {
                    connected: false,
                    message: 'Network connection failed',
                    details: { error: error.message },
                    timestamp
                };
            }

            // If we get here, the connection is working (even if no session exists)
            return {
                connected: true,
                message: 'Connected to Supabase successfully',
                details: {
                    auth_available: true,
                    session_exists: !!data.session
                },
                timestamp
            };

        } catch (error: any) {
            // More detailed error information
            let errorMessage = 'Connection failed';
            let errorDetails: any = {};

            if (error.code === 'ENOTFOUND') {
                errorMessage = 'DNS resolution failed - check your internet connection';
                errorDetails = { code: error.code, hostname: error.hostname };
            } else if (error.code === 'ECONNREFUSED') {
                errorMessage = 'Connection refused - server may be down';
                errorDetails = { code: error.code };
            } else if (error.code === 'ETIMEDOUT') {
                errorMessage = 'Connection timeout - check your network';
                errorDetails = { code: error.code };
            } else if (error.message && error.message.includes('fetch failed')) {
                errorMessage = 'Network request failed - check internet connection and firewall';
                errorDetails = { originalError: error.message };
            } else {
                errorMessage = error.message || 'Unknown connection error';
                errorDetails = { error: error.toString() };
            }

            return {
                connected: false,
                message: errorMessage,
                details: errorDetails,
                timestamp
            };
        }
    }

    // Get project information
    async getProjectInfo(): Promise<{
        url: string;
        keyPrefix: string;
        status: string;
        timestamp: string;
    }> {
        const supabaseUrl = this.configService.get<string>('SUPABASE_URL');
        const supabaseKey = this.configService.get<string>('SUPABASE_KEY');

        return {
            url: supabaseUrl || 'NOT_SET',
            keyPrefix: supabaseKey ? supabaseKey.substring(0, 20) + '...' : 'NOT_SET',
            status: this.connectionStatus,
            timestamp: new Date().toISOString()
        };
    }
}