export declare class CreateArticleDto {
    title: string;
    content: string;
    category: string;
    imageUrl?: string;
    author?: string;
    isDraft?: boolean;
    scheduledAt?: string;
    searchDescription?: string;
}
export declare class UpdateArticleDto {
    title?: string;
    content?: string;
    category?: string;
    imageUrl?: string;
    author?: string;
    isDraft?: boolean;
    scheduledAt?: string;
    searchDescription?: string;
}
