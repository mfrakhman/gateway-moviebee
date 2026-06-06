import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private readonly authUrl = process.env.AUTH_SERVICE_URL ?? 'http://auth-moviebee:3000';
  private readonly movieUrl = process.env.MOVIE_SERVICE_URL ?? 'http://movie-moviebee:3000';

  async checkHealth() {
    const [auth, movie] = await Promise.all([
      this.ping(this.authUrl),
      this.ping(this.movieUrl),
    ]);

    const allUp = auth === 'up' && movie === 'up';

    return {
      status: allUp ? 'ok' : 'degraded',
      services: {
        auth: { status: auth },
        movie: { status: movie },
      },
    };
  }

  private async ping(baseUrl: string): Promise<'up' | 'down'> {
    try {
      const res = await fetch(`${baseUrl}/health`, {
        signal: AbortSignal.timeout(3000),
      });
      return res.ok ? 'up' : 'down';
    } catch {
      return 'down';
    }
  }
}
