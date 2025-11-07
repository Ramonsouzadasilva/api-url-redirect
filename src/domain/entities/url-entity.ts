export class UrlEntity {
  constructor(
    public readonly id: string,
    public readonly originalUrl: string,
    public readonly shortCode: string,
    public readonly clicks: number,
    public readonly expiresAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  get isExpired(): boolean {
    if (!this.expiresAt) return false;
    return new Date() > this.expiresAt;
  }

  incrementClicks(): UrlEntity {
    return new UrlEntity(
      this.id,
      this.originalUrl,
      this.shortCode,
      this.clicks + 1,
      this.expiresAt,
      this.createdAt,
      new Date(),
    );
  }
}
