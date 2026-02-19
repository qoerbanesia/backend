export declare class CreateArticleDto {
    title: string;
    content: string;
    category: string;
    imageUrl?: string;
    author?: string;
    isDraft?: boolean;
    searchDescription?: string;
    scheduledAt?: Date;
}
export declare class UpdateArticleDto {
    title?: string;
    content?: string;
    category?: string;
    imageUrl?: string;
    author?: string;
    isDraft?: boolean;
    searchDescription?: string;
    scheduledAt?: Date;
}
