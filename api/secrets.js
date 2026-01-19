// api/secrets.js
export default function handler(request, response) {
    // We are NOT pasting keys here. 
    // We are telling Vercel to look up these names in its settings.
    response.status(200).json({
        SUPABASE_URL: process.env.SUPABASE_URL,
        SUPABASE_KEY: process.env.SUPABASE_KEY
    });
}
