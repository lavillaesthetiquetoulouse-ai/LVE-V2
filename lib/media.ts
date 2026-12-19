// The local mirror also makes offline development possible.
const publicRoot = 'https://fbslsxzirjpyzgqbdkfe.supabase.co/storage/v1/object/public/Images/v3'
const root = process.env.NEXT_PUBLIC_MEDIA_ROOT ?? (process.env.NODE_ENV === 'development' ? '' : publicRoot)
export const mediaUrl = (path: string) => root + path
