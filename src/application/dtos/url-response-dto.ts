export class UrlResponseDto {
  id: string;
  originalUrl: string;
  shortUrl: string;
  shortCode: string;
  clicks: number;
  expiresAt: Date | null;
  createdAt: Date;
}
