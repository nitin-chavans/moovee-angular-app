export function getRatingColor(rating: number): string {

    if (rating >= 8) return 'var(--color-green)';
    if (rating >= 6.5) return 'var(--color-blue)';
    if (rating >= 5) return 'var(--color-orange)';
    return 'var(--color-red)';

}
